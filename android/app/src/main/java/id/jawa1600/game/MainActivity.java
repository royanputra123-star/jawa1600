package id.jawa1600.game;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.net.Uri;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;

/** Host lokal saja: tidak memerlukan izin internet dan tidak memuat server eksternal. */
public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView view;
    @Override public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        view = new WebView(this);
        WebSettings settings = view.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        view.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView web, WebResourceRequest request) {
                Uri uri = request.getUrl();
                return !"https".equals(uri.getScheme()) || !HOST.equals(uri.getHost());
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView web, WebResourceRequest request) {
                Uri uri=request.getUrl();
                if (!"https".equals(uri.getScheme()) || !HOST.equals(uri.getHost()) || !"GET".equals(request.getMethod())) return denied();
                String path=uri.getPath();
                if (path==null || !path.startsWith("/") || path.contains("..") || path.contains("\\")) return denied();
                String asset=path.substring(1);
                try {
                    InputStream input=getAssets().open(asset);
                    String mime=asset.endsWith(".html")?"text/html":asset.endsWith(".css")?"text/css":asset.endsWith(".js")?"application/javascript":asset.endsWith(".svg")?"image/svg+xml":asset.endsWith(".json")?"application/json":asset.endsWith(".png")?"image/png":asset.endsWith(".jpg")||asset.endsWith(".jpeg")?"image/jpeg":"application/octet-stream";
                    return new WebResourceResponse(mime,(mime.equals("image/png") || mime.equals("image/jpeg"))?null:"UTF-8",input);
                } catch (IOException e) { return denied(); }
            }
        });
        setContentView(view);
        view.loadUrl("https://"+HOST+"/web/index.html");
    }
    private static WebResourceResponse denied() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", Collections.emptyMap(), new ByteArrayInputStream("Not found".getBytes(StandardCharsets.UTF_8)));
    }
    @Override protected void onDestroy() { if (view!=null) { view.destroy(); view=null; } super.onDestroy(); }
}
