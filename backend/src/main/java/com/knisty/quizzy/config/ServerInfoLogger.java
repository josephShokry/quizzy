package com.knisty.quizzy.config;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.WriterException;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.web.context.WebServerInitializedEvent;
import org.springframework.context.ApplicationListener;
import org.springframework.stereotype.Component;

import java.net.InetAddress;
import java.net.UnknownHostException;

@Component
public class ServerInfoLogger implements ApplicationListener<WebServerInitializedEvent> {
    private static final Logger logger = LoggerFactory.getLogger(ServerInfoLogger.class);

    @Override
    public void onApplicationEvent(WebServerInitializedEvent event) {
        try {
            int port = event.getWebServer().getPort();
            String ip = InetAddress.getLocalHost().getHostAddress();

            String networkUrl = "http://" + ip + ":" + port;

            StringBuilder output = new StringBuilder();
            output.append("\n========================================\n");
            output.append("🎮 Quizzy Server Started!\n");
            output.append("========================================\n");
            output.append("  Local:   http://localhost:").append(port).append("\n");
            output.append("  Network: ").append(networkUrl).append("\n");
            output.append("\n📱 Scan QR code with your phone:\n\n");
            output.append(generateQrString(networkUrl));
            output.append("========================================\n");

            logger.info(output.toString());

        } catch (UnknownHostException e) {
            e.printStackTrace();
        }
    }

    private String generateQrString(String text) {
        try {
            QRCodeWriter qrCodeWriter = new QRCodeWriter();
            BitMatrix matrix = qrCodeWriter.encode(text, BarcodeFormat.QR_CODE, 30, 30);

            StringBuilder qr = new StringBuilder();

            qr.append("  ".repeat(Math.max(0, matrix.getWidth() + 2)));
            qr.append("\n");

            for (int y = 0; y < matrix.getHeight(); y++) {
                qr.append("  "); // Left border
                for (int x = 0; x < matrix.getWidth(); x++) {
                    qr.append(matrix.get(x, y) ? "██" : "  ");
                }
                qr.append("  \n");
            }

            qr.append("  ".repeat(Math.max(0, matrix.getWidth() + 2)));
            qr.append("\n");

            return qr.toString();

        } catch (WriterException e) {
            logger.error("Failed to generate QR code", e);
            return "[QR code generation failed]\n";
        }
    }
}
