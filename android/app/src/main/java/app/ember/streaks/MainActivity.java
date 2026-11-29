package app.ember.streaks;

import android.content.Intent;
import android.os.Bundle;
import android.view.KeyEvent;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(EmberStatusPlugin.class);
        super.onCreate(savedInstanceState);
        keepTarget(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        keepTarget(intent);
    }

    // Notification taps carry the page to open; the web app pulls it with EmberStatus.takeTarget().
    private void keepTarget(Intent i) {
        if (i != null && i.hasExtra(EmberStatusPlugin.EXTRA)) EmberStatusPlugin.target = i.getStringExtra(EmberStatusPlugin.EXTRA);
    }

    // Volume keys count dhikr while the counter screen is open and the setting is on.
    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        int k = e.getKeyCode();
        if (EmberStatusPlugin.volumeKeys && (k == KeyEvent.KEYCODE_VOLUME_UP || k == KeyEvent.KEYCODE_VOLUME_DOWN)) {
            if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0 && getBridge() != null)
                getBridge().eval("window.emberVol&&emberVol(" + (k == KeyEvent.KEYCODE_VOLUME_UP ? 1 : -1) + ")", null);
            return true;
        }
        return super.dispatchKeyEvent(e);
    }
}
