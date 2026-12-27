import {App, onlyEvents} from "@slack/bolt";
import {config} from "dotenv";
import {initializeApp} from "firebase/app";
import {getDatabase, ref, set, push, get} from "firebase/database"
import {getAuth, signInWithEmailAndPassword} from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyCQeDWLLvN-s3_vKQw7cfi-rju9VwGxRes",
  authDomain: "colormychannel.firebaseapp.com",
  databaseURL: "https://colormychannel-default-rtdb.firebaseio.com",
  projectId: "colormychannel",
  storageBucket: "colormychannel.firebasestorage.app",
  messagingSenderId: "939265963625",
  appId: "1:939265963625:web:9f7956da23ebb7a0f294f8"
};

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!
});


initializeApp(firebaseConfig);
const db = getDatabase();
const auth = getAuth();

(async () => {
    await signInWithEmailAndPassword(auth, "m@goo.gl", process.env.PASSWORD || "")
    app.command('/post', async({command,ack,respond}) => {
        await ack();
        app.logger.info("Command: "+command.text);
        const to = command.text.slice(command.text.indexOf("@")+1, command.text.indexOf("|"))
        const from = command.user_id;
        const msg = command.text.slice(command.text.indexOf(">")+1).trim().replaceAll('\n','');
        await app.client.chat.postMessage({
            channel: to,
            text: `hey <@${to}>! you just got a message from <@${from}>: \n\n> ${msg}\n\nsend /seemymessages to view all your messages (here or in <#${process.env.CHANNEL_ID}> works!)`
        })
        await app.client.chat.postMessage({
            channel: process.env.CHANNEL_ID || "",
            text: `<@${from}> just sent <@${to}> a message: ${msg}`
        })
        await set(push(ref(db, `users/${to}`)), {
            from,
            message: msg
        })
    })
    app.command('/seemymessages', async ({command,ack,respond}) => {
        await ack();
        const snapshot = await get(ref(db, "users/"+command.user_id))
        if (snapshot.exists()) {
            let response = "";
            snapshot.forEach(one => {
                response += `from <@${one.val().from}>: ${one.val().message}\n`
            })
            respond(`good news, you have ${response.split("\n").length-1} messages:\n`+response)
        } else {
            respond(`Sorry, you don't have any messages :(`)
        }
    })
    await app.start(process.env.PORT || 3000)
    app.logger.info('running')
})();