# Scope: Name an Android manifest permission
id: android-permission · by: claude (draft: the owner may veto any line)

A platform permission that Android defines as a constant in the `Manifest.permission` reference, the kind an app declares in AndroidManifest.xml. It is named by its constant, with or without its namespace prefix and in any case, or by one of the few plain aliases listed under In. Every protection level counts, as do deprecated constants. App-defined, vendor and third-party permissions do not.

## Sub-kinds
- normal (install-time): INTERNET, ACCESS_NETWORK_STATE, WAKE_LOCK, VIBRATE, NFC, BLUETOOTH, RECEIVE_BOOT_COMPLETED, FOREGROUND_SERVICE
- dangerous (runtime): CAMERA, RECORD_AUDIO, ACCESS_FINE_LOCATION, READ_CONTACTS, SEND_SMS, POST_NOTIFICATIONS, BLUETOOTH_CONNECT
- special access: SYSTEM_ALERT_WINDOW, WRITE_SETTINGS, MANAGE_EXTERNAL_STORAGE, REQUEST_INSTALL_PACKAGES, SCHEDULE_EXACT_ALARM, PACKAGE_USAGE_STATS
- signature and privileged: INSTALL_PACKAGES, WRITE_SECURE_SETTINGS, REBOOT, READ_LOGS, BIND_ACCESSIBILITY_SERVICE, BIND_DEVICE_ADMIN
- deprecated or removed: READ_EXTERNAL_STORAGE, WRITE_EXTERNAL_STORAGE, GET_TASKS, PROCESS_OUTGOING_CALLS, USE_FINGERPRINT

## In
- Any `Manifest.permission` constant, past or present, whatever its protection level. INTERNET is as valid as any runtime permission.
- The bare name or the full string, case-insensitive, including constants outside the android.permission namespace (SET_ALARM, ADD_VOICEMAIL, INSTALL_SHORTCUT).
- camera (CAMERA) and NFC (NFC): the plain word is the constant.
- microphone: alias of RECORD_AUDIO, since the Settings label maps to that one constant.
- notifications: alias of POST_NOTIFICATIONS, the one permission behind the runtime notification prompt.
- "Display over other apps" and "Draw over other apps": aliases of SYSTEM_ALERT_WINDOW.
- "Modify system settings": alias of WRITE_SETTINGS.
- BLUETOOTH_CONNECT, READ_EXTERNAL_STORAGE and WRITE_EXTERNAL_STORAGE: documented constants, deprecation or newer replacements notwithstanding.

## Out
- location: a group label covering fine, coarse and background location, so name the constant.
- contacts: a group label covering READ_CONTACTS, WRITE_CONTACTS and GET_ACCOUNTS.
- storage: covers several read, write, manage and media constants.
- Other group labels and `Manifest.permission_group` names (phone, SMS, calendar, call logs, nearby devices, sensors): none picks out a single permission.
- Other Settings labels or special-access toggles not listed as aliases above: name the constant.
- App-defined custom permissions.
- Third-party and OEM permissions (com.google.android.c2dm.permission.RECEIVE, Samsung permissions).
- Linux and security concepts (rwx, SELinux, the inet group).
- MDM policies and user restrictions.
- Manifest elements and attributes (uses-permission, uses-feature, protectionLevel) and API calls (requestPermissions).

## Examples
- off-by-one: INTERNET, CAMERA, ACCESS_FINE_LOCATION, RECORD_AUDIO, READ_CONTACTS
- npe: WRITE_EXTERNAL_STORAGE, ACCESS_COARSE_LOCATION, BLUETOOTH, VIBRATE, SEND_SMS, POST_NOTIFICATIONS
- leak: WAKE_LOCK, SYSTEM_ALERT_WINDOW, RECEIVE_BOOT_COMPLETED, FOREGROUND_SERVICE, BLUETOOTH_CONNECT
- race: QUERY_ALL_PACKAGES, SCHEDULE_EXACT_ALARM, BIND_ACCESSIBILITY_SERVICE, WRITE_SECURE_SETTINGS, ACTIVITY_RECOGNITION
- heisenbug: BROADCAST_STICKY, SET_PROCESS_LIMIT, DIAGNOSTIC, BIND_CARRIER_MESSAGING_SERVICE, MANAGE_ONGOING_CALLS
