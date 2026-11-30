package fr.emeraldlanguagelearning.quizbuilder;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.GeolocationPermissions;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.core.content.FileProvider;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.util.ArrayList;

/**
 * Quiz Builder: a WebView around assets/index.html, served from https://appassets.androidplatform.net
 * so IndexedDB, geolocation and the microphone work. Adds camera/video/audio capture for file inputs
 * and a small bridge to share exported files (Drive, email…) through the Android share sheet.
 */
public class MainActivity extends Activity {
    private static final String HOME = "https://appassets.androidplatform.net/assets/index.html";
    private static final int PICK = 41, PERM_LOC = 51, PERM_MIC = 52;
    private WebView web;
    private WebViewAssetLoader loader;
    private ValueCallback<Uri[]> pendingUpload;
    private Uri captureUri;
    private String pendingGeoOrigin;
    private GeolocationPermissions.Callback pendingGeo;
    private PermissionRequest pendingMic;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setGeolocationEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setSupportMultipleWindows(false);
        s.setSupportZoom(false);
        web.addJavascriptInterface(new Bridge(), "AndroidBridge");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return loader.shouldInterceptRequest(r.getUrl());
            }
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return openOutside(r.getUrl());
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback cb) {
                if (has(Manifest.permission.ACCESS_FINE_LOCATION)) { cb.invoke(origin, true, false); return; }
                pendingGeoOrigin = origin; pendingGeo = cb;
                requestPermissions(new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION}, PERM_LOC);
            }
            @Override
            public void onPermissionRequest(PermissionRequest req) {
                runOnUiThread(() -> {
                    if (has(Manifest.permission.RECORD_AUDIO)) { req.grant(req.getResources()); return; }
                    pendingMic = req;
                    requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, PERM_MIC);
                });
            }
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (pendingUpload != null) pendingUpload.onReceiveValue(null);
                pendingUpload = callback;
                captureUri = null;
                String accept = String.join(",", params.getAcceptTypes()).toLowerCase();
                Intent i;
                if (params.isCaptureEnabled() && accept.contains("image")) {
                    try {
                        File dir = new File(getCacheDir(), "captures"); dir.mkdirs();
                        File f = new File(dir, "photo-" + System.currentTimeMillis() + ".jpg");
                        captureUri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", f);
                    } catch (Exception e) { captureUri = null; }
                    i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
                    i.putExtra(MediaStore.EXTRA_OUTPUT, captureUri);
                    i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
                } else if (params.isCaptureEnabled() && accept.contains("video")) {
                    i = new Intent(MediaStore.ACTION_VIDEO_CAPTURE);
                    i.putExtra(MediaStore.EXTRA_DURATION_LIMIT, 60);
                    i.putExtra(MediaStore.EXTRA_SIZE_LIMIT, 58L * 1024 * 1024);
                } else if (params.isCaptureEnabled() && accept.contains("audio")) {
                    i = new Intent(MediaStore.Audio.Media.RECORD_SOUND_ACTION);
                } else {
                    i = new Intent(Intent.ACTION_GET_CONTENT);
                    i.addCategory(Intent.CATEGORY_OPENABLE);
                    String type = accept.contains("image") ? "image/*" : accept.contains("video") ? "video/*" : accept.contains("audio") ? "audio/*" : "*/*";
                    i.setType(type);
                    i = Intent.createChooser(i, null);
                }
                try { startActivityForResult(i, PICK); }
                catch (ActivityNotFoundException e) {
                    pendingUpload = null;
                    Toast.makeText(MainActivity.this, "No app found for this", Toast.LENGTH_SHORT).show();
                    return false;
                }
                return true;
            }
        });

        setContentView(web);
        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(HOME);
    }

    private boolean has(String p) { return checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED; }

    /** Google Maps, Drive and other web links open in their own apps, not inside the builder. */
    private boolean openOutside(Uri uri) {
        String scheme = uri.getScheme();
        if ("appassets.androidplatform.net".equals(uri.getHost()) || "about".equals(scheme) || "data".equals(scheme) || "blob".equals(scheme)) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); }
        catch (ActivityNotFoundException e) { Toast.makeText(this, "No app found to open this link", Toast.LENGTH_SHORT).show(); }
        return true;
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        boolean ok = res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED;
        if (code == PERM_LOC && pendingGeo != null) { pendingGeo.invoke(pendingGeoOrigin, ok, false); pendingGeo = null; }
        if (code == PERM_MIC && pendingMic != null) { if (ok) pendingMic.grant(pendingMic.getResources()); else pendingMic.deny(); pendingMic = null; }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != PICK || pendingUpload == null) return;
        Uri[] result = null;
        if (resultCode == RESULT_OK) {
            if (captureUri != null) result = new Uri[]{captureUri};
            else if (data != null && data.getClipData() != null) {
                int n = data.getClipData().getItemCount();
                result = new Uri[n];
                for (int k = 0; k < n; k++) result[k] = data.getClipData().getItemAt(k).getUri();
            } else if (data != null && data.getData() != null) result = new Uri[]{data.getData()};
        }
        pendingUpload.onReceiveValue(result);
        pendingUpload = null;
        captureUri = null;
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.appBack&&window.appBack())?'1':'0'", v -> {
            if (!"\"1\"".equals(v)) finish();
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

    private static String safe(String name) {
        String n = name.replaceAll("[\\\\/:*?\"<>|]", "_").trim();
        return n.isEmpty() ? "file" : n;
    }

    /** Called from JavaScript: write exported files in chunks, then open the share sheet. */
    private class Bridge {
        private File dir() { File d = new File(getCacheDir(), "share"); d.mkdirs(); return d; }

        @JavascriptInterface public void fileBegin(String name) {
            File d = dir();
            new File(d, safe(name)).delete();
        }
        @JavascriptInterface public void fileAppend(String name, String b64) {
            try (FileOutputStream o = new FileOutputStream(new File(dir(), safe(name)), true)) {
                o.write(Base64.decode(b64, Base64.DEFAULT));
            } catch (Exception e) { toast("Could not write " + name); }
        }
        @JavascriptInterface public void shareFiles(String json, String title) {
            try {
                JSONArray arr = new JSONArray(json);
                ArrayList<Uri> uris = new ArrayList<>();
                String mime = null;
                for (int k = 0; k < arr.length(); k++) {
                    JSONObject f = arr.getJSONObject(k);
                    uris.add(FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", new File(dir(), safe(f.getString("name")))));
                    String m = f.optString("mime", "*/*");
                    mime = mime == null ? m : (mime.equals(m) ? mime : (mime.split("/")[0].equals(m.split("/")[0]) ? mime.split("/")[0] + "/*" : "*/*"));
                }
                Intent send;
                if (uris.size() == 1) {
                    send = new Intent(Intent.ACTION_SEND);
                    send.putExtra(Intent.EXTRA_STREAM, uris.get(0));
                } else {
                    send = new Intent(Intent.ACTION_SEND_MULTIPLE);
                    send.putParcelableArrayListExtra(Intent.EXTRA_STREAM, uris);
                }
                send.setType(mime == null ? "*/*" : mime);
                send.putExtra(Intent.EXTRA_SUBJECT, title);
                ClipData clip = ClipData.newRawUri(title, uris.get(0));
                for (int k = 1; k < uris.size(); k++) clip.addItem(new ClipData.Item(uris.get(k)));
                send.setClipData(clip);
                send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                runOnUiThread(() -> startActivity(Intent.createChooser(send, title)));
            } catch (Exception e) { toast("Could not share: " + e.getMessage()); }
        }
        @JavascriptInterface public void setBackHandler(String fn) { /* back button calls window.appBack() */ }
        private void toast(String m) { runOnUiThread(() -> Toast.makeText(MainActivity.this, m, Toast.LENGTH_LONG).show()); }
    }
}
