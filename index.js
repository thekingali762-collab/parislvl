const { Client } = require('discord.js-selfbot-v13');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client();

// ضع توكن حسابك هنا
const TOKEN = "MTI4MzExNDMxNDQ1NDAwNzkyMA.GqkKDw.d4htacKCXqtSwTnGOXCIKi5PM73NBTykFRHNug";

// ضع أيدي الروم الصوتي وأيدي السيرفر هنا
const CHANNEL_ID = "1531037016018391190";
const GUILD_ID = "930396594409467925";

client.on('ready', async () => {
    console.log(`تم تسجيل الدخول بنجاح باسم: ${client.user.tag}`);

    try {
        const guild = await client.guilds.fetch(GUILD_ID);
        const channel = await guild.channels.fetch(CHANNEL_ID);

        if (!channel || !channel.isVoice()) {
            console.log("خطأ: الروم الصوتي غير موجود أو غير صحيح!");
            return;
        }

        // الاتصال بالروم الصوتي
        const connection = joinVoiceChannel({
            channelId: channel.id,
            guildId: guild.id,
            adapterCreator: guild.voiceAdapterCreator,
            selfDeaf: true,  // كتم الصوت لنفسك (أضمن وأأمن)
            selfMute: true   // عمل ميوت لنفسك
        });

        console.log(`تم بنجاح الانضمام إلى الروم الصوتي: ${channel.name}`);
    } catch (error) {
        console.error("صار خطأ أثناء محاولة الاتصال بالروم:", error);
    }
});

client.login(TOKEN);
