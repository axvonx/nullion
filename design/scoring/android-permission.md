# Scoring: android-permission (Name an Android manifest permission (e.g. INTERNET or android.permission.CAMERA))

782 answers (Bit Flip and Works on my machine left out); 13 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 6 (1%) | 5 | 0 |
| npe | 35 (4%) | 16 | 0 |
| leak | 7 (1%) | 27 | 0 |
| race | 2 (0%) | 93 | 0 |
| heisenbug | 732 (94%) | 641 | 0 |

Same tier as today: 650/782 (83%).

## Off-by-one (6)

ACCESS_FINE_LOCATION 6.0* [0c 0q 0f 0s 0p], INTERNET 5.4 [0c 4661q 0f 0s 0p], READ_CONTACTS 5.0* [0c 0q 0f 0s 0p], ACCESS_COARSE_LOCATION 5.0* [0c 0q 0f 0s 0p], READ_EXTERNAL_STORAGE 5.0* [0c 0q 0f 0s 0p], CAMERA 4.8 [0c 0q 1f 0s 0p]

## Null pointer exception (35)

RECORD_AUDIO 4.3 [0c 0q 0f 0s 0p], BLUETOOTH 4.0* [0c 20206q 0f 0s 0p], WRITE_EXTERNAL_STORAGE 3.9 [0c 0q 0f 0s 0p], ACCESS_NETWORK_STATE 3.0 [0c 25q 0f 0s 0p], CALL_PHONE 3.0* [0c 0q 0f 0s 0p], READ_SMS 3.0* [0c 3q 0f 0s 0p], SEND_SMS 3.0* [0c 0q 1f 0s 0p], WRITE_CONTACTS 3.0* [0c 0q 0f 0s 0p], VIBRATE 3.0* [0c 0q 0f 0s 0p], READ_PHONE_STATE 2.9 [0c 0q 0f 0s 0p], BLUETOOTH_CONNECT 2.9 [0c 0q 0f 0s 0p], POST_NOTIFICATIONS 2.9 [0c 16945q 0f 0s 0p], GET_ACCOUNTS 2.9 [0c 0q 0f 0s 0p], WRITE_SMS 2.8 [0c 0q 0f 0s 0p], ACCESS_WIFI_STATE 2.7 [0c 0q 0f 0s 0p], READ_CALL_LOG 2.7 [0c 0q 0f 0s 0p], READ_CALENDAR 2.6 [0c 0q 0f 0s 0p], ACCESS_NOTIFICATIONS 2.6 [0c 0q 0f 0s 0p], WAKE_LOCK 2.5 [0c 537q 0f 0s 0p], READ_MEDIA_IMAGES 2.5 [0c 0q 0f 0s 0p], ACCESS_BACKGROUND_LOCATION 2.4 [0c 0q 0f 0s 0p], ACTIVITY_RECOGNITION 2.4 [0c 202q 0f 0s 0p], WRITE_CALENDAR 2.4 [0c 0q 0f 0s 0p], BLUETOOTH_ADMIN 2.3 [0c 0q 0f 0s 0p], FOREGROUND_SERVICE 2.3 [0c 757q 0f 0s 0p], BLUETOOTH_SCAN 2.3 [0c 0q 0f 0s 0p], SYSTEM_ALERT_WINDOW 2.3 [0c 64q 0f 0s 0p], CHANGE_NETWORK_STATE 2.2 [0c 0q 0f 0s 0p], RECEIVE_BOOT_COMPLETED 2.2 [0c 160q 0f 0s 0p], INSTALL_PACKAGES 2.1 [0c 616q 0f 0s 0p], READ_MEDIA_VIDEO 2.1 [0c 0q 0f 0s 0p], ANSWER_PHONE_CALLS 2.1 [0c 0q 0f 0s 0p], READ_PHONE_NUMBERS 2.0 [0c 0q 0f 0s 0p], RECEIVE_SMS 2.0* [0c 0q 0f 0s 0p], REQUEST_INSTALL_PACKAGES 2.0 [0c 0q 0f 0s 0p]

## Memory leak (7)

STATUS_BAR 1.6 [0c 2475q 1f 0s 0p], ACCOUNT_MANAGER 1.4 [0c 516q 0f 0s 0p], NETWORK_SCAN 1.1 [0c 99q 0f 0s 0p], REBOOT 1.0 [0c 2229q 0f 0s 0p], SERIAL_PORT 0.8 [0c 12643q 0f 0s 0p], USER_ACTIVITY 0.8 [0c 72q 0f 0s 0p], RESET_PASSWORD 0.3 [0c 331q 0f 0s 0p]

## Race condition (2)

SET_ORIENTATION 0.9 [0c 11q 0f 0s 0p], HDMI_CEC 0.3 [0c 28q 0f 0s 0p]

## Heisenbug (732)

MANAGE_MEDIA 2.0 [0c 0q 0f 0s 0p], WRITE_CALL_LOG 2.0 [0c 0q 0f 0s 0p], NEARBY_WIFI_DEVICES 2.0 [0c 0q 0f 0s 0p], NETWORK_SETTINGS 1.9 [0c 0q 0f 0s 0p], WRITE_SETTINGS 1.9 [0c 0q 0f 0s 0p], NFC 1.9 [0c 0q 0f 0s 0p], MANAGE_EXTERNAL_STORAGE 1.9 [0c 0q 0f 0s 0p], READ_BASIC_PHONE_STATE 1.9 [0c 0q 0f 0s 0p], READ_MEDIA_AUDIO 1.8 [0c 0q 0f 0s 0p], MANAGE_DOCUMENTS 1.8 [0c 0q 0f 0s 0p], CHANGE_WIFI_STATE 1.8 [0c 0q 0f 0s 0p], SET_ALARM 1.8 [0c 0q 0f 0s 0p], USE_FINGERPRINT 1.8 [0c 0q 0f 0s 0p], QUERY_ALL_PACKAGES 1.7 [0c 0q 0f 0s 0p], SCHEDULE_EXACT_ALARM 1.7 [0c 0q 0f 0s 0p], BATTERY_STATS 1.7 [0c 0q 2f 0s 0p], ACCESS_MEDIA_LOCATION 1.7 [0c 0q 0f 0s 0p], BLUETOOTH_ADVERTISE 1.7 [0c 0q 0f 0s 0p], USE_BIOMETRIC 1.7 [0c 0q 0f 0s 0p], MODIFY_PHONE_STATE 1.7 [0c 0q 0f 0s 0p], PROCESS_OUTGOING_CALLS 1.7 [0c 0q 0f 0s 0p], ACCESS_NETWORK_CONDITIONS 1.6 [0c 0q 0f 0s 0p], READ_LOGS 1.6 [0c 0q 0f 0s 0p], RECEIVE_MMS 1.6 [0c 0q 0f 0s 0p], READ_VOICEMAIL 1.6 [0c 0q 0f 0s 0p], REQUEST_IGNORE_BATTERY_OPTIMIZATIONS 1.6 [0c 0q 0f 0s 0p], MODIFY_AUDIO_SETTINGS 1.6 [0c 0q 0f 0s 0p], BODY_SENSORS 1.5 [0c 0q 0f 0s 0p], FOREGROUND_SERVICE_LOCATION 1.5 [0c 0q 0f 0s 0p], LAUNCH_PERMISSION_SETTINGS 1.5 [0c 0q 0f 0s 0p], BACKUP 1.5 [0c 0q 2f 0s 0p], SET_TIME 1.5 [0c 0q 0f 0s 0p], ACCESS_NOTIFICATION_POLICY 1.4 [0c 0q 0f 0s 0p], PACKAGE_USAGE_STATS 1.4 [0c 0q 0f 0s 0p], KILL_BACKGROUND_PROCESSES 1.4 [0c 0q 0f 0s 0p], BROADCAST_SMS 1.4 [0c 0q 0f 0s 0p], RECORD_BACKGROUND_AUDIO 1.4 [0c 0q 0f 0s 0p], BACKGROUND_CAMERA 1.4 [0c 0q 0f 0s 0p], SYSTEM_APPLICATION_OVERLAY 1.4 [0c 0q 0f 0s 0p], GET_TASKS 1.4 [0c 0q 0f 0s 0p], REMOVE_ACCOUNTS 1.4 [0c 0q 0f 0s 0p], DEVICE_POWER 1.4 [0c 0q 0f 0s 0p], DELETE_PACKAGES 1.4 [0c 0q 0f 0s 0p], ADD_VOICEMAIL 1.3 [0c 0q 0f 0s 0p], TURN_SCREEN_ON 1.3 [0c 0q 0f 0s 0p], USE_EXACT_ALARM 1.3 [0c 0q 0f 0s 0p], MANAGE_WIFI_INTERFACES 1.3 [0c 0q 0f 0s 0p], MANAGE_ACCESSIBILITY 1.3 [0c 0q 0f 0s 0p], ACCESS_MOCK_LOCATION 1.3 [0c 0q 0f 0s 0p], FOREGROUND_SERVICE_MEDIA_PLAYBACK 1.3 [0c 0q 0f 0s 0p], FORCE_STOP_PACKAGES 1.3 [0c 0q 0f 0s 0p], SEND_SMS_NO_CONFIRMATION 1.3 [0c 0q 0f 0s 0p], BIND_DEVICE_ADMIN 1.3 [0c 0q 0f 0s 0p], START_ACTIVITIES_FROM_BACKGROUND 1.3 [0c 0q 0f 0s 0p], UPDATE_LOCK 1.3 [0c 0q 0f 0s 0p], LOCAL_MAC_ADDRESS 1.3 [0c 0q 0f 0s 0p], MANAGE_DEFAULT_APPLICATIONS 1.3 [0c 0q 0f 0s 0p], BROADCAST_STICKY 1.2 [0c 0q 0f 0s 0p], CONTROL_LOCATION_UPDATES 1.2 [0c 0q 0f 0s 0p], DELETE_CACHE_FILES 1.2 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
