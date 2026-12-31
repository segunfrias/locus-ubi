package com.locusubi.app;
import java.io.*;import java.nio.file.*;import java.security.*;import com.sun.net.httpserver.*;import java.net.*;
public class Prueba {
  static Path srv;static int mal=0;
  static void ok(String n,boolean b){System.out.println((b?"ok   ":"MAL  ")+n);if(!b)mal++;}
  static String sha(String x)throws Exception{StringBuilder s=new StringBuilder();for(byte b:MessageDigest.getInstance("SHA-256").digest(x.getBytes("UTF-8")))s.append(String.format("%02x",b));return s.toString();}
  static void pub(long v,int min,String html,String shaHtml,String extra)throws Exception{Files.createDirectories(srv.resolve("img"));Files.write(srv.resolve("index.html"),html.getBytes("UTF-8"));Files.write(srv.resolve("img/a.jpg"),"foto".getBytes());Files.write(srv.resolve("version.txt"),("version "+v+"\nminapk "+min+"\n"+(shaHtml==null?sha(html):shaHtml)+" index.html\n"+sha("foto")+" img/a.jpg\n"+extra).getBytes("UTF-8"));}
  static String lee(Actualizador a,String f)throws Exception{InputStream i=a.abrir(f);return i==null?null:new String(i.readAllBytes(),"UTF-8");}
  public static void main(String[] z)throws Exception{
    srv=Files.createTempDirectory("srv");File r=Files.createTempDirectory("web").toFile();
    HttpServer h=HttpServer.create(new InetSocketAddress("127.0.0.1",0),0);h.createContext("/",e->{Path f=srv.resolve(e.getRequestURI().getPath().substring(1));if(!Files.exists(f)){e.sendResponseHeaders(404,-1);return;}byte[] b=Files.readAllBytes(f);e.sendResponseHeaders(200,b.length);e.getResponseBody().write(b);e.close();});h.start();
    String b="http://127.0.0.1:"+h.getAddress().getPort()+"/";Actualizador a=new Actualizador(r,b,100,2);
    ok("arranca con lo del APK",lee(a,"index.html")==null);
    pub(100,2,"uno",null,"");ok("misma version: nada",a.buscar()==0);
    pub(200,2,"dos",null,"");ok("version nueva",a.buscar()==1);ok("no cambia hasta recargar",lee(a,"index.html")==null);a.tomar();ok("recarga: usa la nueva","dos".equals(lee(a,"index.html")));
    ok("al reabrir sigue la nueva","dos".equals(lee(new Actualizador(r,b,100,2),"index.html")));
    pub(300,2,"tres",sha("otra cosa"),"");ok("huella que no coincide: no activa",a.buscar()==2);a.tomar();ok("sigue la anterior","dos".equals(lee(a,"index.html")));
    pub(310,2,"x",null,sha("x")+" ../../malo.html\n");ok("ruta tramposa rechazada",a.buscar()==2);ok("no lee fuera de la carpeta",a.abrir("../activa.txt")==null);
    pub(320,9,"x",null,"");ok("pide APK nuevo",a.buscar()==3);
    pub(400,2,"rota",null,"");ok("baja la 400",a.buscar()==1);a.tomar();a.descartar();ok("descartada: vuelve al APK",lee(a,"index.html")==null&&!a.usaBajada());ok("no la vuelve a bajar",a.buscar()==0);
    pub(500,2,"cinco",null,"");ok("la siguiente si",a.buscar()==1);a.tomar();ok("usa la 500","cinco".equals(lee(a,"index.html")));
    ok("APK mas nuevo gana",lee(new Actualizador(r,b,600,2),"index.html")==null);
    h.stop(0);ok("sin conexion",new Actualizador(r,b,100,2).buscar()==2);
    ok("carpetas limpias: "+String.join(",",r.list()),r.list().length<=3);
    System.out.println(mal==0?"TODO BIEN":"FALLAS "+mal);System.exit(mal);
  }
}
