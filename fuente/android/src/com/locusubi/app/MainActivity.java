package com.locusubi.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.view.View;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;
import java.io.BufferedReader;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;

/** Muestra la app, guardada entera dentro del APK. Los links externos se abren en el navegador. */
public class MainActivity extends Activity {
    private static final String HOST = "app.locusubi.local";
    private static final String BASE = "https://raw.githubusercontent.com/segunfrias/locus-ubi/main/app/";
    private static final long CADA = 30 * 60 * 1000L;
    private WebView web;
    private Actualizador act;
    private volatile boolean buscando;
    private long ultima;

    @Override
    protected void onCreate(Bundle estado) {
        super.onCreate(estado);
        act = new Actualizador(new File(getFilesDir(), "web"), BASE, incluida(), 2);
        web = new WebView(this);
        web.setBackgroundColor(0xFF202923);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);
        web.setWebViewClient(new Cliente());
        setContentView(web);
        if (estado == null || web.restoreState(estado) == null) {
            web.loadUrl("https://" + HOST + "/index.html");
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle estado) {
        super.onSaveInstanceState(estado);
        web.saveState(estado);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }

    @Override
    protected void onPause() { web.onPause(); super.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); if (ultima == 0 || SystemClock.elapsedRealtime() - ultima > CADA) buscar(false); }

    @Override
    protected void onDestroy() { web.destroy(); super.onDestroy(); }

    /** Versión que vino adentro del APK. */
    private long incluida() {
        try {
            BufferedReader r = new BufferedReader(new InputStreamReader(getAssets().open("www/version.txt"), "UTF-8"));
            try { return Long.parseLong(r.readLine().split(" ")[1]); } finally { r.close(); }
        } catch (Exception e) { return 0; }
    }

    /** Busca una versión nueva sin frenar la pantalla. Si la pidió la persona, siempre contesta. */
    private void buscar(final boolean pedido) {
        if (buscando) return;
        buscando = true;
        ultima = SystemClock.elapsedRealtime();
        new Thread(new Runnable() { public void run() {
            final int r = act.buscar();
            runOnUiThread(new Runnable() { public void run() {
                buscando = false;
                if (isDestroyed()) return;
                if (r == Actualizador.HAY) js("window.locusNueva&&locusNueva()");
                else if (r == Actualizador.APK_VIEJO) js("window.locusAviso&&locusAviso('Hay una app nueva para instalar. Pedila a quien te la pasó.')");
                else if (pedido) js("window.locusAviso&&locusAviso('" + (r == Actualizador.NO_HAY ? "Ya tenés la última versión" : "No pude buscar. Revisá tu conexión.") + "')");
            } });
        } }).start();
    }

    private void js(String c) { web.evaluateJavascript(c, null); }

    /** Si una versión bajada no llega a dibujarse, vuelve a la del APK. */
    private void controlar() {
        if (!act.usaBajada()) return;
        web.postDelayed(new Runnable() { public void run() {
            if (isDestroyed()) return;
            web.evaluateJavascript("(function(){var a=document.getElementById('app');return !!a&&a.children.length>0&&typeof locusEntrar==='function'})()", new ValueCallback<String>() {
                public void onReceiveValue(String ok) {
                    if ("true".equals(ok) || !act.usaBajada()) return;
                    act.descartar();
                    web.loadUrl("https://" + HOST + "/index.html");
                }
            });
        } }, 4000);
    }

    private static String tipo(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".jpg")) return "image/jpeg";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    private class Cliente extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            String p = u.getPath();
            if (p == null || p.equals("/")) p = "/index.html";
            if (r.isForMainFrame()) act.tomar();
            try {
                InputStream in = act.abrir(p.substring(1));
                if (in == null) in = getAssets().open("www" + p);
                return new WebResourceResponse(tipo(p), p.endsWith(".html") ? "UTF-8" : null, in);
            } catch (IOException e) {
                WebResourceResponse no = new WebResourceResponse("text/plain", "UTF-8", new ByteArrayInputStream(new byte[0]));
                no.setStatusCodeAndReasonPhrase(404, "Not Found");
                return no;
            }
        }

        @Override
        public void onPageFinished(WebView v, String url) { controlar(); }

        @Override
        @SuppressWarnings("deprecation")
        public boolean shouldOverrideUrlLoading(WebView v, String url) {
            Uri u = Uri.parse(url);
            if (HOST.equals(u.getHost())) {
                if (!"/buscar-actualizacion".equals(u.getPath())) return false;
                buscar(true);
                return true;
            }
            String q = u.getScheme();
            if (!"https".equals(q) && !"http".equals(q)) return true;
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, u));
            } catch (ActivityNotFoundException e) {
                Toast.makeText(MainActivity.this, "No hay un navegador para abrir el link", Toast.LENGTH_LONG).show();
            }
            return true;
        }
    }
}
