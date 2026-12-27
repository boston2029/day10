# ColorMyChannel

## Intro

This is a Slack bot that lets you send other people messages. It then DMs them with the message, and it posts your message to #colormychannel-advent on the Hack Club Slack.

## Setup on your machine/server

Um yeah, basically just clone the repo, make a Firebase project, make your own .env (with SLACK_BOT_TOKEN, SLACK_SIGNING_SECRET, PASSWORD, and CHANNEL_ID) and refer to package.json scripts for how to run and build.

You will also need to enable Interactivity & Shortcuts in Slack Apps and set the Slash Commands (/post and /seemymessages). Make sure /post has escaping mentions enabled, and enable the messages tab in App Home.

If you choose to keep the Firebase Auth lines for security, just set your Firebase RTDB rules so read and write are `auth != null && auth.uid === 'YOUR_UID_HERE'`.

## How to use

Whether your in the [Hack Club Slack](https://hackclub.enterprise.slack.com/archives/C0D00SVRQ4W), or just installing this on your own channel, basically you just use it via slash commands.

/post [@username message] lets you post a message to someone. /seemymessages lets you see all the messages that have been posted to you.

Upon posting a message it will also appear in the channel you set in `.env`.
