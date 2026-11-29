package app.ember.streaks;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.graphics.drawable.IconCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;


/** Ongoing status notification. Its status-bar icon is today's dhikr count, drawn as text like a battery percent. */
@CapacitorPlugin(name = "EmberStatus")
public class EmberStatusPlugin extends Plugin {
    static final String EXTRA = "ember_target";
    static final String CHANNEL = "status";
    static final int ID = 7001;
    static volatile boolean volumeKeys = false;
    static volatile String target = null;

    @PluginMethod
    public void setVolumeKeys(PluginCall call) {
        volumeKeys = Boolean.TRUE.equals(call.getBoolean("on", false));
        call.resolve();
    }

    @PluginMethod
    public void takeTarget(PluginCall call) {
        JSObject r = new JSObject();
        r.put("target", target);
        target = null;
        call.resolve(r);
    }

    @PluginMethod
    public void update(PluginCall call) {
        Context ctx = getContext();
        NotificationManagerCompat nm = NotificationManagerCompat.from(ctx);
        if (!Boolean.TRUE.equals(call.getBoolean("show", false)) || !nm.areNotificationsEnabled()) {
            nm.cancel(ID);
            call.resolve();
            return;
        }
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel(CHANNEL, "Status bar", NotificationManager.IMPORTANCE_LOW);
            ch.setShowBadge(false);
            ctx.getSystemService(NotificationManager.class).createNotificationChannel(ch);
        }
        String badge = call.getString("badge", "");
        NotificationCompat.Builder b = new NotificationCompat.Builder(ctx, CHANNEL)
            .setContentTitle(call.getString("title", "Stride Up"))
            .setContentText(call.getString("text", ""))
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setSilent(true)
            .setShowWhen(false)
            .setContentIntent(open(ctx, call.getString("target", "today"), 1));
        if (badge != null && !badge.isEmpty()) {
            b.setSmallIcon(IconCompat.createWithBitmap(badgeIcon(badge)));
            b.addAction(0, "Dhikr", open(ctx, "dhikr", 2));
        } else {
            b.setSmallIcon(android.R.drawable.ic_popup_reminder);
        }
        try {
            nm.notify(ID, b.build());
        } catch (SecurityException e) {
            // notification permission was revoked; nothing to show
        }
        call.resolve();
    }

    private PendingIntent open(Context ctx, String page, int code) {
        Intent i = new Intent(ctx, MainActivity.class)
            .setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP)
            .putExtra(EXTRA, page);
        return PendingIntent.getActivity(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    // Status-bar icons are alpha masks, so white text on transparent shows in the system tint.
    // "25/33" is drawn as a stacked fraction so each number stays readable at status-bar size.
    static Bitmap badgeIcon(String s) {
        int size = 96;
        Bitmap bm = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888);
        Canvas cv = new Canvas(bm);
        int slash = s.indexOf('/');
        if (slash < 0) {
            drawFit(cv, s, size / 2f, size, size * 0.9f);
        } else {
            drawFit(cv, s.substring(0, slash), size * 0.25f, size, size * 0.5f);
            drawFit(cv, s.substring(slash + 1), size * 0.75f, size, size * 0.5f);
        }
        return bm;
    }

    private static void drawFit(Canvas cv, String s, float cy, int width, float height) {
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setColor(Color.WHITE);
        p.setTypeface(Typeface.create(Typeface.DEFAULT, Typeface.BOLD));
        p.setTextAlign(Paint.Align.CENTER);
        p.setTextSize(height);
        float w = p.measureText(s);
        if (w > width) p.setTextSize(height * width / w);
        Paint.FontMetrics fm = p.getFontMetrics();
        cv.drawText(s, width / 2f, cy - (fm.ascent + fm.descent) / 2, p);
    }
}
