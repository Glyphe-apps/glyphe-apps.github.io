---
layout: doc
title: Remotist プライバシーポリシー
english: "#english"
---

# Remotist プライバシーポリシー

制定日: 2026年12月（公開日に確定）  
提供者: Glyphe（以下「提供者」）  
お問い合わせ: [Glyphe.info@gmail.com](mailto:Glyphe.info@gmail.com)

Remotist（iPhone 用）と Remotist Host（Mac 用）（以下あわせて「本アプリ」）は、Mac を iPhone から操作するためのアプリです。本アプリにおける情報の取り扱いを、以下のとおりお知らせします。

## 1. 結論

- **提供者は、利用者の画面・入力した文字・ファイル・クリップボードを、収集・取得・送信しません。** 提供者のサーバーは、これらを受け取りません。
- iPhone と Mac（Remotist Host）の通信は、**利用者のネットワークの中を、直接**通ります。提供者のサーバーは通りません。
- 本アプリには、**広告・アクセス解析・トラッキングの仕組みはありません**。アカウントの登録も要りません。
- 購入は、App Store で行います。

## 2. 通信の相手と内容

<div class="comm comm-ja" markdown="1">

| 相手 | 内容 | 暗号化 |
|---|---|---|
| iPhone と利用者の Mac（Remotist Host）。同じ Wi-Fi・有線・VPN（Tailscale など）を通して、直接 | Mac の画面（動画）・音・キーとマウスの操作・ウインドウの一覧（アプリの名前・ウインドウの題名・小さな絵。ウインドウを選ぶため）・壁紙・Mac の様子・ファイルとクリップボード（利用者が操作したとき）・音声入力で文字にした文字・Mac のネットワークの識別子（MAC アドレス。眠った Mac を起こすため） | TLS 1.2（事前共有鍵）。鍵は、QR コードの合言葉から作ります。合言葉が合わない相手とは、通信が始まりません |
| iPhone と利用者の Mac（Mac の画面共有〈VNC〉の接続を選んだとき） | Mac の画面・キーとマウスの操作 | Mac の画面共有（VNC）の方式に従います。外出先では、VPN など、暗号化された経路を使うことをお勧めします |
| Apple | 購入と購入の復元（App Store）。端末の中の認識に対応していない言語で音声入力をしたときの、Apple の音声認識 | Apple の通信に従います。提供者は、これらの内容を受け取りません |

</div>

**音声入力**は、iPhone で声を文字にしてから、文字だけを Mac に送ります。iPhone のマイクの音を Mac へ送ることはありません。

本アプリが、提供者のサーバーへ送信する通信はありません。更新の確認・利用状況の送信もありません。

## 3. 端末の中に保存される情報

次の情報は、**利用者の iPhone・Mac の中にだけ**保存されます。提供者が見たり、受け取ったりすることはありません。

<div class="comm comm-ja3" markdown="1">

| 場所 | 情報 | 目的 |
|---|---|---|
| iPhone（キーチェーン） | 接続用の合言葉・iPhone を見分ける ID・VNC のパスワード・無料体験の開始日 | 接続・本人確認・体験期間の管理 |
| iPhone | 接続先（Mac の名前・アドレス）・Mac の MAC アドレス・設定・よく使うボタン・通信量の記録 | 接続しなおし・眠った Mac を起こす・画面の設定・通信量の表示 |
| Mac（Remotist Host） | 合言葉・許可した iPhone の一覧（iPhone の ID のハッシュ・名前・許可した日・最後に使った日） | 接続の認証・「許可した iPhone」の管理（メニューから取り消せます） |
| Mac（Remotist Host） | Remotist Host の記録ファイル（Mac の中だけに保存）: 接続・切断の時刻、iPhone の名前、画質などの設定、送った量、権限の変化、開いたアプリの名前 | 動作の確認。画面・入力した文字・クリップボードの中身・ファイルの名前と中身は書きません。Mac の中だけにあり、いつでも削除できます |

</div>

本アプリを削除すると、iPhone の情報も削除されます（キーチェーンの項目は、端末の仕様により残る場合があります）。

## 4. 本アプリが使う許可

<div class="comm comm-ja4" markdown="1">

| 許可 | 場所 | 使う目的 |
|---|---|---|
| ローカルネットワーク | iPhone | 同じネットワークの Mac を見つけて、つなぐ。眠った Mac を起こす信号を、同じネットワークの中だけに送る |
| 画面収録 | Mac（Host） | Mac の画面・ウインドウを、iPhone に映す |
| アクセシビリティ | Mac（Host） | iPhone からの操作（キー・ポインタ）を、Mac に入れる。ウインドウの大きさを iPhone の画面に合わせる。Mac のメニューを読む |
| オートメーション（Finder） | Mac（Host） | Finder のウインドウへのファイルの出し入れ |
| Face ID / パスコード | iPhone | アプリを開くときの本人確認（端末の中で完結。提供者は生体情報を受け取りません） |
| マイク・音声認識 | iPhone | 「文字を打つ」を長押しして話したときだけ、声を文字にして Mac に送る。録音は残しません |

</div>

## 5. 外部への提供・第三者

提供者は、利用者の情報を、第三者に提供しません。購入は、Apple（App Store）が処理します。提供者は、支払いの情報を受け取りません。

## 6. 子どもの利用

本アプリは、年齢にかかわらず、子どもから情報を収集しません。

## 7. 変更

内容を変えるときは、このページを更新し、改定日を書きます。

## 8. お問い合わせ

[Glyphe.info@gmail.com](mailto:Glyphe.info@gmail.com)

---

<div id="english"></div>

# Remotist Privacy Policy (English)

Effective: December 2026 (exact date to be set at release) — Provider: Glyphe — Contact: [Glyphe.info@gmail.com](mailto:Glyphe.info@gmail.com)

## 1. Summary
- **We do not collect, receive, or send your screen, what you type, your files, or your clipboard.** Our servers receive none of it.
- Communication between your iPhone and your Mac (Remotist Host) goes **directly through your own network**. It never passes through a server of ours.
- The app has **no ads, no analytics, and no tracking**, and needs no account.
- Purchases are made through the App Store.

## 2. Who the app communicates with
<div class="comm comm-en" markdown="1">

| Party | Content | Encryption |
|---|---|---|
| Your iPhone and your own Mac (Remotist Host), directly over the same Wi-Fi, a wired network, or a VPN such as Tailscale | Your Mac's screen (video), sound, key and mouse input, the window list (app names, window titles and thumbnails, so you can pick a window), wallpaper, Mac status, files and clipboard (only when you use them), text produced by dictation, and the Mac's network identifier (MAC address, used to wake a sleeping Mac) | TLS 1.2 (pre-shared key) derived from the secret in the QR code. A device without the matching secret cannot start a connection |
| Your iPhone and your own Mac (when you choose a macOS Screen Sharing / VNC connection) | Your Mac's screen and key and mouse input | Follows the Screen Sharing (VNC) protocol. Away from home, we recommend an encrypted path such as a VPN |
| Apple | Purchases and restoring purchases (App Store); Apple's speech recognition when you dictate in a language that on-device recognition does not support | Follows Apple's connections. We do not receive this content |

</div>

**Dictation:** your iPhone turns your voice into text, and only the text is sent to your Mac. Your iPhone's microphone audio is never sent to the Mac.

The app makes no connection to any server of ours. It does not check for updates or send usage data.

## 3. Information stored on your devices
Stored **only on your iPhone and Mac**. We never see or receive it.

<div class="comm comm-en3" markdown="1">

| Where | Information | Purpose |
|---|---|---|
| iPhone (Keychain) | Connection secret, an ID that identifies the iPhone, VNC password, start date of the free trial | Connecting, verifying the device, managing the trial |
| iPhone | Saved Macs (name, address), the Mac's MAC address, settings, favorite buttons, data-usage records | Reconnecting, waking a sleeping Mac, display settings, showing data usage |
| Mac (Remotist Host) | Secret, list of allowed iPhones (hashed iPhone ID, name, date allowed, last used) | Authenticating connections and managing allowed iPhones (you can revoke from the menu) |
| Mac (Remotist Host) | Remotist Host log file (stored only on your Mac): connection and disconnection times, iPhone names, quality settings, amount sent, permission changes, names of apps opened | Checking operation. It never contains your screen, what you type, clipboard contents, or file names and contents. It stays on your Mac, and you can delete it any time |

</div>

Deleting the app removes the iPhone-side information (Keychain items may remain, depending on iOS).

## 4. Permissions the app uses
<div class="comm comm-en4" markdown="1">

| Permission | Where | Purpose |
|---|---|---|
| Local Network | iPhone | Find and connect to your Mac on the same network; send a wake signal within that network only |
| Screen Recording | Mac (Host) | Show your Mac's screen and windows on your iPhone |
| Accessibility | Mac (Host) | Enter key and pointer input from your iPhone; fit windows to your iPhone's shape; read the Mac's menus |
| Automation (Finder) | Mac (Host) | Move files to and from Finder windows |
| Face ID / passcode | iPhone | Verify you when opening the app (handled on the device; we never receive biometric data) |
| Microphone / Speech Recognition | iPhone | Only while you hold the dictation button: turn your voice into text and send the text to the Mac. No recording is kept |

</div>

## 5. Third parties
We do not share your information with third parties. Purchases are processed by Apple (App Store); we never receive payment information.

## 6. Children's privacy
The app collects no personal information from anyone, regardless of age.

## 7. Changes
If this policy changes, we will update this page and its date.

## 8. Contact
[Glyphe.info@gmail.com](mailto:Glyphe.info@gmail.com)
