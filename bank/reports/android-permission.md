# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Android, permission, manifest.

## android-permission

784 candidates; 736 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| RECOVERY ⚠ counts said off-by-one | 2 | 21 | 141 | 0.96 | heisenbug | judge (override) | heisenbug | — |
| CAMERA | 2 | 16 | 180 | 0.95 | off-by-one | counts | off-by-one | — |
| RANGING ⚠ counts said off-by-one | 21 | 14 | 603 | 0.94 | heisenbug | judge (override) | heisenbug | — |
| INTERNET | 1 | 55 | 278 | 0.93 | off-by-one | counts | off-by-one | — |
| BLUETOOTH | 0 | 32 | 45 | 0.69 | npe | counts | npe | — |
| POST_NOTIFICATIONS | 0 | 22 | 40 | 0.67 | npe | counts | npe | — |
| DIAGNOSTIC ⚠ counts said npe | 0 | 7 | 191 | 0.66 | heisenbug | judge (override) | heisenbug | — |
| NFC | 0 | 24 | 13 | 0.60 | npe | counts | npe | — |
| BACKUP | 1 | 4 | 17 | 0.55 | leak | counts | race | — |
| ACTIVITY_RECOGNITION | 0 | 8 | 24 | 0.52 | leak | counts | race | — |
| RECORD_AUDIO ⚠ counts said leak | 0 | 3 | 42 | 0.46 | off-by-one | judge (override) | off-by-one | — |
| DUMP | 1 | 3 | 7 | 0.46 | race | judge | race | — |
| USER_ACTIVITY ⚠ counts said leak | 0 | 4 | 24 | 0.44 | heisenbug | judge (override) | heisenbug | — |
| REBOOT | 3 | 2 | 3 | 0.44 | race | judge | race | — |
| VIBRATE | 0 | 4 | 22 | 0.44 | leak | counts | npe | — |
| MANAGE_USERS | 0 | 1 | 11 | 0.28 | race | counts | race | — |
| SHUTDOWN | 0 | 2 | 5 | 0.27 | race | judge | race | — |
| BODY_SENSORS | 0 | 2 | 3 | 0.24 | leak | judge | leak | — |
| MANAGE_ACCESSIBILITY | 0 | 1 | 6 | 0.23 | heisenbug | judge | heisenbug | — |
| SEND_SMS | 0 | 1 | 4 | 0.21 | npe | judge | npe | — |
| FOREGROUND_SERVICE | 0 | 2 | 1 | 0.19 | leak | judge | leak | — |
| USE_FINGERPRINT | 0 | 2 | 1 | 0.19 | leak | judge | leak | — |
| CREATE_USERS | 0 | 1 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| DEVICE_POWER | 0 | 1 | 2 | 0.17 | heisenbug | judge | heisenbug | — |
| BRICK | 0 | 0 | 7 | 0.16 | bitflip | pin | race | — |
| UWB_RANGING | 0 | 1 | 1 | 0.14 | race | judge | race | — |
| WAKE_LOCK | 0 | 2 | 0 | 0.14 | leak | judge | leak | — |
| DYNAMIC_INSTRUMENTATION | 0 | 0 | 5 | 0.14 | heisenbug | judge | heisenbug | — |
| WRITE_SETTINGS | 0 | 0 | 4 | 0.12 | leak | judge | leak | — |
| INSTALL_PACKAGES | 0 | 0 | 3 | 0.11 | leak | judge | leak | — |
| NETWORK_SETTINGS | 0 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| SATELLITE_COMMUNICATION | 0 | 0 | 3 | 0.11 | heisenbug | judge | heisenbug | — |
| ACCESS_WIFI_STATE | 0 | 1 | 0 | 0.09 | npe | judge | npe | — |
| STATUS_BAR | 0 | 1 | 0 | 0.09 | race | judge | race | — |
| USE_BIOMETRIC | 0 | 1 | 0 | 0.09 | leak | judge | leak | — |
| ACCESS_NOTIFICATIONS | 0 | 1 | 0 | 0.09 | heisenbug | judge | heisenbug | — |
| NETWORK_SCAN | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| HOLD_PERMISSION | 0 | 0 | 2 | 0.08 | heisenbug | judge | heisenbug | — |
| BIND_CONTROLS | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| BLUETOOTH_CONNECT | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| BLUETOOTH_SCAN | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| HIGH_SAMPLING_RATE_SENSORS | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| LOCATION_HARDWARE | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| READ_LOGS | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| READ_PHONE_STATE | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| RECEIVE_SMS | 0 | 0 | 1 | 0.05 | npe | judge | npe | — |
| REORDER_TASKS | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| SYSTEM_ALERT_WINDOW | 0 | 0 | 1 | 0.05 | leak | judge | leak | — |
| EXECUTE_APP_FUNCTIONS | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| INJECT_EVENTS | 0 | 0 | 1 | 0.05 | race | judge | race | — |
| QUERY_USERS | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| SCORE_NETWORKS | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| SYSTEM_CAMERA | 0 | 0 | 1 | 0.05 | heisenbug | judge | heisenbug | — |
| ACCEPT_HANDOVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_BACKGROUND_LOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ACCESS_BLOBS_ACROSS_USERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_CHECKIN_PROPERTIES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_COARSE_LOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ACCESS_FINE_LOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| ACCESS_HIDDEN_PROFILES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_LOCATION_EXTRA_COMMANDS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ACCESS_MEDIA_LOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ACCESS_NETWORK_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ACCESS_NOTIFICATION_POLICY ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ACCOUNT_MANAGER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADD_VOICEMAIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ANSWER_PHONE_CALLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| APPLY_PICTURE_PROFILE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BATTERY_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_ACCESSIBILITY_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_APPWIDGET ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_APP_FUNCTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_AUTOFILL_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_CALL_REDIRECTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CARRIER_MESSAGING_CLIENT_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CARRIER_MESSAGING_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CARRIER_SERVICES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CHOOSER_TARGET_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_COMPANION_DEVICE_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CONDITION_PROVIDER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CREDENTIAL_PROVIDER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_DEVICE_ADMIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_DREAM_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_INCALL_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_INPUT_METHOD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_MIDI_DEVICE_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_NFC_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_NOTIFICATION_LISTENER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_PRINT_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_QUICK_ACCESS_WALLET_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_QUICK_SETTINGS_TILE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_REMOTEVIEWS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_SCREENING_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TELECOM_CONNECTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TEXT_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TV_AD_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TV_INPUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TV_INTERACTIVE_APP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_VISUAL_VOICEMAIL_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_VOICE_INTERACTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_VPN_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BIND_VR_LISTENER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_WALLPAPER ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BLUETOOTH_ADMIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| BLUETOOTH_ADVERTISE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BLUETOOTH_PRIVILEGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BODY_SENSORS_BACKGROUND ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| BROADCAST_PACKAGE_REMOVED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BROADCAST_SMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BROADCAST_STICKY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BROADCAST_WAP_PUSH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CALL_COMPANION_APP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CALL_PHONE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| CALL_PRIVILEGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAPTURE_AUDIO_OUTPUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CHANGE_COMPONENT_ENABLED_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CHANGE_CONFIGURATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CHANGE_NETWORK_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CHANGE_WIFI_MULTICAST_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CHANGE_WIFI_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| CLEAR_APP_CACHE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| CONFIGURE_WIFI_DISPLAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONTROL_LOCATION_UPDATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CREDENTIAL_MANAGER_QUERY_CANDIDATE_CREDENTIALS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CREDENTIAL_MANAGER_SET_ALLOWED_PROVIDERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CREDENTIAL_MANAGER_SET_ORIGIN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DELETE_CACHE_FILES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DELETE_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DELIVER_COMPANION_MESSAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DETECT_SCREEN_CAPTURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| DETECT_SCREEN_RECORDING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DISABLE_KEYGUARD ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ENFORCE_UPDATE_OWNERSHIP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EXECUTE_APP_ACTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EXPAND_STATUS_BAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FACTORY_TEST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FOREGROUND_SERVICE_CAMERA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_CONNECTED_DEVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_DATA_SYNC ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_HEALTH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_LOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_MEDIA_PLAYBACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_MEDIA_PROCESSING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FOREGROUND_SERVICE_MEDIA_PROJECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_MICROPHONE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_PHONE_CALL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_REMOTE_MESSAGING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FOREGROUND_SERVICE_SPECIAL_USE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| FOREGROUND_SERVICE_SYSTEM_EXEMPTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GET_ACCOUNTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| GET_ACCOUNTS_PRIVILEGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GET_PACKAGE_SIZE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GET_TASKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GLOBAL_SEARCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HIDE_OVERLAY_WINDOWS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_LOCATION_PROVIDER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_SHORTCUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| INSTANT_APP_FOREGROUND_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INTERACT_ACROSS_PROFILES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KILL_BACKGROUND_PROCESSES ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| LAUNCH_CAPTURE_CONTENT_ACTIVITY_FOR_NOTE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LAUNCH_MULTI_PANE_SETTINGS_DEEP_LINK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOADER_USAGE_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_LOCK_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_ACCESSIBILITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_ACCOUNT_MANAGEMENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_ACROSS_USERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_ACROSS_USERS_FULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_ACROSS_USERS_SECURITY_CRITICAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_AIRPLANE_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_APPS_CONTROL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_APP_FUNCTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_APP_RESTRICTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_APP_USER_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_ASSIST_CONTENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_AUDIO_OUTPUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_AUTOFILL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_BACKUP_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_BLOCK_UNINSTALL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_BLUETOOTH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_BUGREPORT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_CALLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_CAMERA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_CAMERA_TOGGLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_CERTIFICATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_COMMON_CRITERIA_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_CONTENT_PROTECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_DEBUGGING_FEATURES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_DEFAULT_SMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_DEVICE_IDENTIFIERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_DISPLAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_FACTORY_RESET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_FUN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_INPUT_METHODS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_INSTALL_UNKNOWN_SOURCES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_KEEP_UNINSTALLED_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_KEYGUARD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_LOCALE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_LOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_LOCK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_LOCK_CREDENTIALS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_LOCK_TASK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_MANAGED_SUBSCRIPTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_METERED_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_MICROPHONE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_MICROPHONE_TOGGLE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_MOBILE_NETWORK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_MODIFY_USERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_MTE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_NEARBY_COMMUNICATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_NETWORK_LOGGING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_ORGANIZATION_IDENTITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_OVERRIDE_APN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_PACKAGE_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_PHYSICAL_MEDIA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_PRINTING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_PRIVATE_DNS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_PROFILES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_PROFILE_INTERACTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_PROXY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_QUERY_SYSTEM_UPDATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_RESET_PASSWORD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_RESTRICT_PRIVATE_DNS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_RUNTIME_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_RUN_IN_BACKGROUND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SAFE_BOOT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SCREEN_CAPTURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SCREEN_CONTENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SECURITY_LOGGING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_STATUS_BAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SUPPORT_MESSAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SUSPEND_PERSONAL_APPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SYSTEM_APPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SYSTEM_DIALOGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_SYSTEM_UPDATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_THREAD_NETWORK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_TIME ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_USB_DATA_SIGNALLING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_USB_FILE_TRANSFER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_USERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_VPN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_WALLPAPER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_WIFI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_WINDOWS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_WIPE_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DOCUMENTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MANAGE_EXTERNAL_STORAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MANAGE_MEDIA ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MANAGE_ONGOING_CALLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_OWN_CALLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MANAGE_WIFI_INTERFACES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_WIFI_NETWORK_SELECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MASTER_CLEAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MEDIA_CONTENT_CONTROL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MEDIA_ROUTING_CONTROL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_AUDIO_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| MODIFY_PHONE_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MOUNT_FORMAT_FILESYSTEMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| MOUNT_UNMOUNT_FILESYSTEMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NEARBY_WIFI_DEVICES ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| NFC_PREFERRED_PAYMENT_INFO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFC_TRANSACTION_EVENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OVERRIDE_WIFI_CONFIG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PACKAGE_USAGE_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PERSISTENT_ACTIVITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROCESS_OUTGOING_CALLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| PROVIDE_OWN_AUTOFILL_SUGGESTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROVIDE_REMOTE_CREDENTIALS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUERY_ADVANCED_PROTECTION_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUERY_ALL_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| READ_ASSISTANT_APP_SEARCH_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_BASIC_PHONE_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_CALENDAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| READ_CALL_LOG ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| READ_COLOR_ZONES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_CONTACTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| READ_DROPBOX_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_EXTERNAL_STORAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| READ_HOME_APP_SEARCH_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_INPUT_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_MEDIA_AUDIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| READ_MEDIA_IMAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| READ_MEDIA_VIDEO ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| READ_MEDIA_VISUAL_USER_SELECTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| READ_NEARBY_STREAMING_POLICY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_PHONE_NUMBERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| READ_PRECISE_PHONE_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_SMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| READ_SYNC_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| READ_SYNC_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_SYSTEM_PREFERENCES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_VOICEMAIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RECEIVE_BOOT_COMPLETED ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| RECEIVE_MMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| RECEIVE_WAP_PUSH ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| REQUEST_COMPANION_PROFILE_APP_STREAMING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_COMPANION_PROFILE_AUTOMOTIVE_PROJECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_COMPANION_PROFILE_COMPUTER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_COMPANION_PROFILE_GLASSES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_COMPANION_PROFILE_NEARBY_DEVICE_STREAMING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_COMPANION_PROFILE_WATCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_COMPANION_RUN_IN_BACKGROUND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_COMPANION_SELF_MANAGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_COMPANION_START_FOREGROUND_SERVICES_FROM_BACKGROUND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_COMPANION_USE_DATA_IN_BACKGROUND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_DELETE_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| REQUEST_IGNORE_BATTERY_OPTIMIZATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| REQUEST_INSTALL_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| REQUEST_OBSERVE_COMPANION_DEVICE_PRESENCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_OBSERVE_DEVICE_UUID_PRESENCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_PASSWORD_COMPLEXITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RESTART_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RUN_USER_INITIATED_JOBS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SCHEDULE_EXACT_ALARM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SEND_RESPOND_VIA_MESSAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_ALARM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SET_ALWAYS_FINISH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_ANIMATION_SCALE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_BIOMETRIC_DIALOG_ADVANCED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_DEBUG_APP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_PREFERRED_APPLICATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_PROCESS_LIMIT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_TIME ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SET_TIME_ZONE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| SET_WALLPAPER ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| SET_WALLPAPER_HINTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIGNAL_PERSISTENT_PROCESSES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SMS_FINANCIAL_TRANSACTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| START_FOREGROUND_SERVICES_FROM_BACKGROUND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| START_VIEW_APP_FEATURES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| START_VIEW_PERMISSION_USAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUBSCRIBE_TO_KEYGUARD_LOCKED_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRANSMIT_IR ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TURN_SCREEN_ON ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| TV_IMPLICIT_ENTER_PIP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNINSTALL_SHORTCUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPDATE_DEVICE_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPDATE_PACKAGES_WITHOUT_USER_ACTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USE_EXACT_ALARM ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| USE_FULL_SCREEN_INTENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| USE_ICC_AUTH_WITH_DEVICE_IDENTIFIER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USE_SIP ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WRITE_APN_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WRITE_CALENDAR ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| WRITE_CALL_LOG ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WRITE_CONTACTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| WRITE_EXTERNAL_STORAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| WRITE_GSERVICES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_SECURE_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WRITE_SYNC_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WRITE_SYSTEM_PREFERENCES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_VOICEMAIL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_AMBIENT_CONTEXT_EVENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_AMBIENT_LIGHT_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_BROADCAST_RADIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_BROADCAST_RESPONSE_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_CACHE_FILESYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_CONTEXTUAL_SEARCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_CONTEXT_HUB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_DRM_CERTIFICATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_FINE_POWER_MONITORS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_FM_RADIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_FPS_COUNTER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_HIDDEN_PROFILES_FULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_INSTANT_APPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_LAST_KNOWN_CELL_ID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_LOCUS_ID_USAGE_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_MOCK_LOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ACCESS_MTP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_NETWORK_CONDITIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_PDB_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_RCS_USER_CAPABILITY_EXCHANGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_SHARED_LIBRARIES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_SHORTCUTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_SMARTSPACE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_SURFACE_FLINGER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_TEXT_CLASSIFIER_BY_TYPE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_TUNED_INFO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_TV_DESCRAMBLER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_TV_SHARED_FILTER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_TV_TUNER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_ULTRASOUND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACCESS_VIBRATOR_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ACTIVITY_EMBEDDING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADD_ALWAYS_UNLOCKED_DISPLAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADD_MIRROR_DISPLAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADD_TRUSTED_DISPLAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ADJUST_RUNTIME_PERMISSIONS_POLICY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALLOCATE_AGGRESSIVE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALLOW_ANY_CODEC_FOR_PLAYBACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALLOW_PLACE_IN_MULTI_PANE_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALLOW_SLIPPERY_TOUCHES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ALWAYS_UPDATE_WALLPAPER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| AMBIENT_WALLPAPER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| APPROVE_INCIDENT_REPORTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ASSOCIATE_COMPANION_DEVICES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BACKGROUND_CAMERA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BACKUP_HEALTH_CONNECT_DATA_AND_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BATTERY_PREDICTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_AMBIENT_CONTEXT_DETECTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_ATTENTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_AUGMENTED_AUTOFILL_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CALL_DIAGNOSTIC_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CALL_STREAMING_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CELL_BROADCAST_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CONTENT_CAPTURE_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_CONTENT_SUGGESTIONS_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_DEPENDENCY_INSTALLER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_DIRECTORY_SEARCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_DISPLAY_HASHING_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_DOMAIN_SELECTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_DOMAIN_VERIFICATION_AGENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_EUICC_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_EXPLICIT_HEALTH_CHECK_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_EXTERNAL_STORAGE_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_FIELD_CLASSIFICATION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_GBA_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_HOTWORD_DETECTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_IMS_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_INTRUSION_DETECTION_EVENT_TRANSPORT_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_KEYGUARD_APPWIDGET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_MUSIC_RECOGNITION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_NETWORK_RECOMMENDATION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_NOTIFICATION_ASSISTANT_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_ON_DEVICE_INTELLIGENCE_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_ON_DEVICE_SANDBOXED_INFERENCE_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_PHONE_ACCOUNT_SUGGESTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_POPULATION_DENSITY_PROVIDER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_PRINT_RECOMMENDATION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_REMOTE_LOCKSCREEN_VALIDATION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_RESOLVER_RANKER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_RESUME_ON_REBOOT_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_ROTATION_RESOLVER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_RUNTIME_PERMISSION_PRESENTER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_SATELLITE_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_SETTINGS_SUGGESTIONS_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_SOUND_TRIGGER_DETECTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TELEPHONY_DATA_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TELEPHONY_NETWORK_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TEXTCLASSIFIER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TIME_ZONE_PROVIDER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TRACE_REPORT_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TRANSLATION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TRUST_AGENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_TV_REMOTE_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_VISUAL_QUERY_DETECTION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_WALLPAPER_EFFECTS_GENERATION_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BIND_WEARABLE_SENSING_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BLUETOOTH_MAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BRIGHTNESS_SLIDER_USAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BROADCAST_CLOSE_SYSTEM_DIALOGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BROADCAST_NETWORK_PRIVILEGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BYPASS_CONCURRENT_RECORD_AUDIO_RESTRICTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| BYPASS_ROLE_QUALIFICATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CALL_AUDIO_INTERCEPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAMERA_DISABLE_TRANSMIT_LED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAMERA_HEADLESS_SYSTEM_USER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAMERA_OPEN_CLOSE_LISTENER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAMERA_PRIVACY_ALLOWLIST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAPTURE_AUDIO_HOTWORD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAPTURE_CONSENTLESS_BUGREPORT_DELEGATED_CONSENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAPTURE_CONSENTLESS_BUGREPORT_ON_USERDEBUG_BUILD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAPTURE_MEDIA_OUTPUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAPTURE_TUNER_AUDIO_INPUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAPTURE_TV_INPUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CAPTURE_VOICE_COMMUNICATION_OUTPUT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CHANGE_APP_IDLE_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CHANGE_APP_LAUNCH_TIME_ESTIMATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CHANGE_DEVICE_IDLE_TEMP_WHITELIST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CHECK_REMOTE_LOCKSCREEN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CLEAR_APP_USER_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| COMPANION_APPROVE_WIFI_CONNECTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONFIGURE_DISPLAY_BRIGHTNESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONFIGURE_FACTORY_RESET_PROTECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONFIGURE_INTERACT_ACROSS_PROFILES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONNECTIVITY_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONNECTIVITY_USE_RESTRICTED_NETWORKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONTROL_DEVICE_LIGHTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONTROL_DISPLAY_COLOR_TRANSFORMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONTROL_DISPLAY_SATURATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONTROL_INCALL_EXPERIENCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONTROL_KEYGUARD_SECURE_NOTIFICATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONTROL_OEM_PAID_NETWORK_PREFERENCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CONTROL_VPN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| COPY_ACCOUNTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CREATE_VIRTUAL_DEVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CRYPT_KEEPER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DISABLE_SYSTEM_SOUND_EFFECTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DISPATCH_PROVISIONING_MESSAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| DOMAIN_VERIFICATION_AGENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EMBED_ANY_APP_IN_UNTRUSTED_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EMERGENCY_INSTALL_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ENTER_CAR_MODE_PRIORITIZED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EXECUTE_APP_FUNCTIONS_TRUSTED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| EXEMPT_FROM_AUDIO_RECORD_RESTRICTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FORCE_BACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| FORCE_STOP_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GET_APP_METADATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GET_APP_OPS_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GET_BACKGROUND_INSTALLED_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GET_BINDING_UID_IMPORTANCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GET_HISTORICAL_APP_OPS_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GET_PROCESS_STATE_AND_OOM_SCORE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GET_RUNTIME_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GET_TOP_ACTIVITY_INFO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GRANT_PROFILE_OWNER_DEVICE_IDS_ACCESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| GRANT_RUNTIME_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| GRANT_RUNTIME_PERMISSIONS_TO_TELEPHONY_DEFAULTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HANDLE_CAR_MODE_CHANGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HARDWARE_TEST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HDMI_CEC ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| HIDE_NON_SYSTEM_OVERLAY_WINDOWS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_DEPENDENCY_SHARED_LIBRARIES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_DPC_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_DYNAMIC_SYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_EXISTING_PACKAGES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_GRANT_RUNTIME_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_LOCATION_TIME_ZONE_PROVIDER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_PACKAGE_UPDATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INSTALL_SELF_UPDATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INTENT_FILTER_VERIFICATION_AGENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INTERACT_ACROSS_USERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| INTERACT_ACROSS_USERS_FULL ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| INTERNAL_SYSTEM_WINDOW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| INVOKE_CARRIER_SETUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KEYPHRASE_ENROLLMENT_APPLICATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KILL_ALL_BACKGROUND_PROCESSES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| KILL_UID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LAUNCH_DEVICE_MANAGER_SETUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LAUNCH_PERMISSION_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOCAL_MAC_ADDRESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOCATION_BYPASS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOCK_DEVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOG_FOREGROUND_RESOURCE_USE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| LOOP_RADIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_ACTIVITY_STACKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_ACTIVITY_TASKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_ADVANCED_PROTECTION_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_APP_HIBERNATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_APP_OPS_RESTRICTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_APP_PREDICTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_APP_TOKENS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_AUTO_FILL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_BLUETOOTH_WHEN_WIRELESS_CONSENT_REQUIRED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_CARRIER_OEM_UNLOCK_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_CA_CERTIFICATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_CLIPBOARD_ACCESS_NOTIFICATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_CLOUDSEARCH ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_CONTENT_CAPTURE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_CONTENT_SUGGESTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEBUGGING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEFAULT_APPLICATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_ADMINS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_APP_EXEMPTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_DEVICE_POLICY_AUDIT_LOGGING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_ENHANCED_CONFIRMATION_STATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_ETHERNET_NETWORKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_FACTORY_RESET_PROTECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_GAME_ACTIVITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_GAME_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_GLOBAL_PICTURE_QUALITY_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_GLOBAL_SOUND_QUALITY_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_HOTWORD_DETECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_INTRUSION_DETECTION_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_IPSEC_TUNNELS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_LOW_POWER_STANDBY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_MUSIC_RECOGNITION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_NOTIFICATION_LISTENERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_ONE_TIME_PERMISSION_SESSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_PROFILE_AND_DEVICE_OWNERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_ROLE_HOLDERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_ROLLBACKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_ROTATION_RESOLVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_SAFETY_CENTER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_SEARCH_UI ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_SECURE_LOCK_DEVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_SENSOR_PRIVACY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_SMARTSPACE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_SOUND_TRIGGER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_SPEECH_RECOGNITION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_SUBSCRIPTION_PLANS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_SUBSCRIPTION_USER_ASSOCIATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_TEST_NETWORKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_TIME_AND_ZONE_DETECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_UI_TRANSLATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_USB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_USER_OEM_UNLOCK_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_VOICE_KEYPHRASES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_WALLPAPER_EFFECTS_GENERATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_WEAK_ESCROW_TOKEN ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_WEARABLE_SENSING_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MANAGE_WIFI_COUNTRY_CODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MARK_DEVICE_ORGANIZATION_OWNED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MEDIA_RESOURCE_OVERRIDE_PID ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MIGRATE_HEALTH_CONNECT_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_APPWIDGET_BIND_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_AUDIO_ROUTING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_AUDIO_SETTINGS_PRIVILEGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_CELL_BROADCASTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_DAY_NIGHT_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_NETWORK_ACCOUNTING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_PARENTAL_CONTROLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_QUIET_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MODIFY_SETTINGS_OVERRIDEABLE_BY_RESTORE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MONITOR_DEVICE_CONFIG_ACCESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| MOVE_PACKAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_AIRPLANE_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_CARRIER_PROVISIONING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_FACTORY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_MANAGED_PROVISIONING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_SETUP_WIZARD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_SIGNAL_STRENGTH_WAKEUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_STACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NETWORK_STATS_PROVIDER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NFC_SET_CONTROLLER_ALWAYS_ON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NOTIFICATION_DURING_SETUP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| NOTIFY_TV_INPUTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OBSERVE_APP_USAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OBSERVE_NETWORK_POLICY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OBSERVE_ROLE_HOLDERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OBSERVE_SENSOR_PRIVACY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OPEN_ACCESSIBILITY_DETAILS_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OVERRIDE_COMPAT_CHANGE_CONFIG_ON_RELEASE_BUILD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| OVERRIDE_SYSTEM_KEY_BEHAVIOR_IN_FOCUSED_WINDOW ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PACKAGE_VERIFICATION_AGENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PACKET_KEEPALIVE_OFFLOAD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PEERS_MAC_ADDRESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PERFORM_CDMA_PROVISIONING ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PERFORM_IMS_SINGLE_REGISTRATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PERFORM_SIM_ACTIVATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PERMISSION_MAINLINE_NETWORK_STACK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| POWER_SAVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PREPARE_FACTORY_RESET ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROVIDE_DEFAULT_ENABLED_CREDENTIAL_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROVIDE_RESOLVER_RANKER_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROVIDE_TRUST_AGENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| PROVISION_DEMO_DEVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUARANTINE_APPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUERY_ADMIN_POLICY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUERY_CLONED_APPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUERY_DEVICE_STOLEN_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| QUERY_TIME_ZONE_RULES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RADIO_SCAN_WITHOUT_LOCATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_ACTIVE_EMERGENCY_SESSION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_APP_SPECIFIC_LOCALES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_BLOCKED_NUMBERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_CARRIER_APP_INFO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_CELL_BROADCASTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_CLIPBOARD_IN_BACKGROUND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_CONTENT_RATING_SYSTEMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_DEVICE_CONFIG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_DREAM_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_GLOBAL_APP_SEARCH_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_INSTALLED_SESSION_PATHS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_INSTALL_SESSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_INTRUSION_DETECTION_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_NETWORK_USAGE_HISTORY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_OEM_UNLOCK_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_PEOPLE_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_PRINT_SERVICES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_PRINT_SERVICE_RECOMMENDATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_PRIVILEGED_PHONE_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| READ_PROJECTION_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_RESTRICTED_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_RUNTIME_PROFILES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_SAFETY_CENTER_STATUS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_SEARCH_INDEXABLES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_SUBSCRIPTION_PLANS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_SYSTEM_GRAMMATICAL_GENDER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_SYSTEM_UPDATE_INFO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_WALLPAPER_INTERNAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_WIFI_CREDENTIAL ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| READ_WRITE_SYNC_DISABLED_MODE_CONFIG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REAL_GET_TASKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECEIVE_BLUETOOTH_MAP ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECEIVE_DATA_ACTIVITY_CHANGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECEIVE_DEVICE_CUSTOMIZATION_READY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECEIVE_EMERGENCY_BROADCAST ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECEIVE_SANDBOX_TRIGGER_AUDIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECEIVE_SENSITIVE_NOTIFICATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECEIVE_WIFI_CREDENTIAL_CHANGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECORD_BACKGROUND_AUDIO ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RECOVER_KEYSTORE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REGISTER_CALL_PROVIDER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REGISTER_CONNECTION_MANAGER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REGISTER_NSD_OFFLOAD_ENGINE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REGISTER_SIM_SUBSCRIPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REGISTER_STATS_PULL_ATOM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REMOTE_DISPLAY_PROVIDER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REMOVE_ACCOUNTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REMOVE_DRM_CERTIFICATES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REMOVE_TASKS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RENOUNCE_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REPORT_USAGE_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_NETWORK_SCORES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REQUEST_NOTIFICATION_ASSISTANT_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RESET_PASSWORD ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RESTART_WIFI_SUBSYSTEM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RESTORE_HEALTH_CONNECT_DATA_AND_SETTINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RESTORE_RUNTIME_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RESTRICTED_VR_ACCESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| RETRIEVE_WINDOW_CONTENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REVIEW_ACCESSIBILITY_SERVICES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| REVOKE_RUNTIME_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ROTATE_SURFACE_FLINGER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SCHEDULE_PRIORITIZED_ALARM ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SECURE_ELEMENT_PRIVILEGED_OPERATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SEND_CATEGORY_CAR_NOTIFICATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SEND_DEVICE_CUSTOMIZATION_READY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SEND_SAFETY_CENTER_UPDATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SEND_SHOW_SUSPENDED_APP_DETAILS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SEND_SMS_NO_CONFIRMATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SERIAL_PORT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SETUP_FSVERITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_ACTIVITY_WATCHER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_CLIP_SOURCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_DEFAULT_ACCOUNT_FOR_CONTACTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_HARMFUL_APP_WARNINGS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_LOW_POWER_STANDBY_PORTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_MEDIA_KEY_LISTENER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_ORIENTATION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_POINTER_SPEED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_SCREEN_COMPATIBILITY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_SYSTEM_AUDIO_CAPTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_UNRESTRICTED_KEEP_CLEAR_AREAS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_VOLUME_KEY_LONG_PRESS_LISTENER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_WALLPAPER_COMPONENT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SET_WALLPAPER_DIM_AMOUNT ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHOW_CUSTOMIZED_RESOLVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SHOW_KEYGUARD_MESSAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SIGNAL_REBOOT_READINESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SINGLE_USER_TIS_ACCESS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SOUND_TRIGGER_RUN_IN_BATTERY_SAVER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STAGE_HEALTH_CONNECT_REMOTE_DATA ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| START_ACTIVITIES_FROM_BACKGROUND ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| START_CROSS_PROFILE_ACTIVITIES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| START_REVIEW_PERMISSION_DECISIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| START_TASKS_FROM_RECENTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| START_VIBRATION_SESSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STATUS_BAR_SERVICE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| STOP_APP_SWITCHES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUBSTITUTE_NOTIFICATION_APP_NAME ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUBSTITUTE_SHARE_TARGET_APP_NAME_AND_ICON ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUGGEST_EXTERNAL_TIME ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SUSPEND_APPS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| SYSTEM_APPLICATION_OVERLAY ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TETHER_PRIVILEGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| THREAD_NETWORK_PRIVILEGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TIS_EXTENSION_INTERFACE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TOGGLE_AUTOMOTIVE_PROJECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TRIGGER_LOST_MODE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TV_INPUT_HARDWARE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| TV_VIRTUAL_REMOTE_CONTROLLER ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UNLIMITED_SHORTCUTS_API_CALLS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPDATE_APP_OPS_STATS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPDATE_DEVICE_MANAGEMENT_RESOURCES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPDATE_DOMAIN_VERIFICATION_USER_SELECTION ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPDATE_FONTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPDATE_LOCK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPDATE_TIME_ZONE_RULES ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UPGRADE_RUNTIME_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USE_COLORIZED_NOTIFICATIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USE_ON_DEVICE_INTELLIGENCE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| USE_RESERVED_DISK ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| UWB_PRIVILEGED ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| VIBRATE_VENDOR_EFFECTS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WHITELIST_AUTO_REVOKE_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WHITELIST_RESTRICTED_PERMISSIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIFI_ACCESS_COEX_UNSAFE_CHANNELS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIFI_SET_DEVICE_MOBILITY_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIFI_UPDATE_COEX_UNSAFE_CHANNELS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WIFI_UPDATE_USABILITY_STATS_SCORE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_ALLOWLISTED_DEVICE_CONFIG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_BLOCKED_NUMBERS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_DEVICE_CONFIG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_DREAM_STATE ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_EMBEDDED_SUBSCRIPTIONS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_MEDIA_STORAGE ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WRITE_OBB ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_SECURITY_LOG ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| WRITE_SMS ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| WRITE_VERIFICATION_STATE_E2EE_CONTACT_KEYS ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): DIAGNOSTIC (counts said npe, now heisenbug), RANGING (counts said off-by-one, now heisenbug), RECORD_AUDIO (counts said leak, now off-by-one), RECOVERY (counts said off-by-one, now heisenbug), USER_ACTIVITY (counts said leak, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 19/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-25 06:53 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/android-permission.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (BRICK; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/android-permission.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 785, pass B kept 784 of 791 harvested lines |
| obvious coverage | PASS | 26/26 obvious answers accepted |
| head recall | PASS | head 5/5 well-known probe answers playable (100%, bar 80% for claude-sonnet-5-5); all depths 117/125 (94%); 0 Inbox-only, 8 added to the Inbox; misses: READ_FRAME_BUFFER, BIND_JOB_SERVICE, READ_PROFILE, WRITE_PROFILE, READ_SOCIAL_STREAM, SUBSCRIBED_FEEDS_READ, AUTHENTICATE_ACCOUNTS, MANAGE_ACCOUNTS, USE_CREDENTIALS (design/recall/android-permission-probe.md) |
| link coverage | WARN | 0/783 answers have an article (0 found now) (0%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 19/20 with acceptable tier |
| answer count | PASS | 783 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |
| source kinds the card promises | PASS | every promised kind has a source, or the card promises none |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 16 | 16 |
| Memory leak | 27 | 27 |
| Race condition | 93 | 93 |
| Heisenbug | 641 | 641 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

Source gaps (report only, adopting a source is the owner's call): 9 listed answers the bank lacks; 11 proposed sources exist (design/source-audit/android-permission.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: BRICK**: oddity: Android's first SDK defined a permission literally named BRICK, documented as 'Required to be able to disable the device (very dangerous!)'.
- **Works on my machine: none**: No candidate is both a recognised in-joke or shibboleth and something an ordinary tech-literate player would not type sincerely.

Contenders:

- Bit Flip: MANAGE_DEVICE_POLICY_FUN: oddity: MANAGE_DEVICE_POLICY_FUN lets an admin set Android's real DISALLOW_FUN user restriction, which can switch off 'fun' such as the Easter eggs.
- Works on my machine: SYSTEM_ALERT_WINDOW: Android developers might type it to show they know the obscure constant behind "Draw over other apps", known for overlay attacks, but many would also give it sincerely.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## android-permission
_Name an Android manifest permission (e.g. INTERNET or android.permission.CAMERA)_

Works on my machine:
- [ ] SYSTEM_ALERT_WINDOW
- [ ] WAKE_LOCK
- [ ] QUERY_ALL_PACKAGES
- [ ] BIND_ACCESSIBILITY_SERVICE
- [ ] other: 

Bit Flip:
- [ ] BRICK
- [ ] ALLOW_SLIPPERY_TOUCHES
- [ ] MANAGE_DEVICE_POLICY_FUN
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 15 |
| harvest | done | 3 |
| filter | done | 192 |
| compare | done | 0 |
| escalate | done | 4 |
| merge | done | 38 |
| aliases | done | 193 |
| recall | done | 70 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 13 |
| report | running |  |
