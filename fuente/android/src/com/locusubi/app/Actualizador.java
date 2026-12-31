package com.locusubi.app;

import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Baja la versión nueva de la app desde el repositorio público.
 * version.txt: primera línea "version N", segunda "minapk N", después "sha256 archivo".
 * Nada se activa si un solo archivo no coincide con su sha256.
 */
class Actualizador {
    static final int NO_HAY = 0, HAY = 1, SIN_CONEXION = 2, APK_VIEJO = 3;
    private static final int TOPE = 6 * 1024 * 1024;
    private final File raiz;
    private final String base;
    private final long incluida;
    private final int apk;
    private volatile File dir;

    Actualizador(File raiz, String base, long incluida, int apk) {
        this.raiz = raiz; this.base = base; this.incluida = incluida; this.apk = apk;
        raiz.mkdirs();
        tomar();
    }

    /** Empieza a usar la última versión completa que se haya bajado. */
    synchronized void tomar() {
        long v = leerN("activa.txt");
        File d = new File(raiz, "w" + v);
        dir = v > incluida && new File(d, "index.html").isFile() ? d : null;
        File[] todos = raiz.listFiles();
        if (todos != null) for (File f : todos) if (f.isDirectory() && !f.equals(d) && !f.getName().equals("bajando")) borrar(f);
        if (dir == null) borrar(d);
    }

    boolean usaBajada() { return dir != null; }

    /** El archivo bajado, o null si hay que usar el que vino en el APK. */
    InputStream abrir(String ruta) {
        File d = dir;
        if (d == null || !valida(ruta)) return null;
        try { return new FileInputStream(new File(d, ruta)); } catch (IOException e) { return null; }
    }

    /** La versión bajada no arranca: se descarta y no se vuelve a bajar. */
    synchronized void descartar() {
        long v = leerN("activa.txt");
        try { escribir(new File(raiz, "mala.txt"), String.valueOf(v).getBytes("UTF-8")); } catch (IOException e) { /* se reintenta */ }
        new File(raiz, "activa.txt").delete();
        tomar();
    }

    /** Tarda lo que tarde la red: no toma el candado hasta tener todo. */
    int buscar() {
        File nueva = new File(raiz, "bajando");
        try {
            String[] l = new String(bajar("version.txt?t=" + System.currentTimeMillis()), "UTF-8").trim().split("\\s*\n\\s*");
            long v = Long.parseLong(l[0].split(" ")[1]);
            int min = Integer.parseInt(l[1].split(" ")[1]);
            long activa = Math.max(incluida, leerN("activa.txt"));
            if (v <= activa || v == leerN("mala.txt")) return NO_HAY;
            if (min > apk) return APK_VIEJO;
            Map<String, String> m = new LinkedHashMap<String, String>();
            for (int i = 2; i < l.length; i++) {
                String[] p = l[i].split(" +");
                if (p.length != 2 || !valida(p[1])) throw new IOException("lista");
                m.put(p[1], p[0]);
            }
            if (!m.containsKey("index.html")) throw new IOException("sin index");
            borrar(nueva);
            for (Map.Entry<String, String> e : m.entrySet()) {
                byte[] b = previo(e.getKey());
                if (b == null || !sha(b).equals(e.getValue())) b = bajar(e.getKey() + "?v=" + v);
                if (!sha(b).equals(e.getValue())) throw new IOException("no coincide " + e.getKey());
                escribir(new File(nueva, e.getKey()), b);
            }
            synchronized (this) {
                File d = new File(raiz, "w" + v);
                borrar(d);
                if (!nueva.renameTo(d)) throw new IOException("no se pudo activar");
                escribir(new File(raiz, "activa.txt"), String.valueOf(v).getBytes("UTF-8"));
            }
            return HAY;
        } catch (Exception e) {
            borrar(nueva);
            return SIN_CONEXION;
        }
    }

    private byte[] previo(String ruta) {
        InputStream in = abrir(ruta);
        if (in == null) return null;
        try { return leer(in); } catch (IOException e) { return null; }
    }

    private byte[] bajar(String ruta) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(base + ruta).openConnection();
        c.setConnectTimeout(10000); c.setReadTimeout(20000); c.setUseCaches(false);
        try {
            if (c.getResponseCode() != 200) throw new IOException("http " + c.getResponseCode());
            return leer(c.getInputStream());
        } finally { c.disconnect(); }
    }

    private static byte[] leer(InputStream in) throws IOException {
        try {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[16384]; int n;
            while ((n = in.read(b)) > 0) { o.write(b, 0, n); if (o.size() > TOPE) throw new IOException("muy grande"); }
            return o.toByteArray();
        } finally { in.close(); }
    }

    private long leerN(String f) {
        try { return Long.parseLong(new String(leer(new FileInputStream(new File(raiz, f))), "UTF-8").trim()); } catch (Exception e) { return 0; }
    }

    private static void escribir(File f, byte[] b) throws IOException {
        f.getParentFile().mkdirs();
        File t = new File(f.getPath() + ".tmp");
        FileOutputStream o = new FileOutputStream(t);
        try { o.write(b); o.getFD().sync(); } finally { o.close(); }
        if (!t.renameTo(f)) throw new IOException("no se pudo guardar");
    }

    static boolean valida(String r) { return r.matches("([a-z0-9]+/)?[a-z0-9]+\\.(html|jpg|woff2)"); }

    private static String sha(byte[] b) throws Exception {
        StringBuilder s = new StringBuilder();
        for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format("%02x", x));
        return s.toString();
    }

    private static void borrar(File f) {
        File[] h = f.listFiles();
        if (h != null) for (File x : h) borrar(x);
        f.delete();
    }
}
