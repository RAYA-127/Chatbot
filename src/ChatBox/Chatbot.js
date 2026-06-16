const Chatbot = {
  getResponse: (userMsg) => {
    const msg = userMsg.toLowerCase().trim();

    if (msg.includes('nanna')) {
      return {
        type: 'text',
        content:
          "1) raya means \n" +
          "2) raya day  \n " +
          "3) whats honey fav food  \n " +
          "4) honeys fav sweet\n" +
          "5) betta fav pic \n" +
          "6) betta can you dance for me  (or) betta dance \n" +
          "7)betta more pics \n" +
          "8)betta pics \n" +
          "9)betta video\n" +
          "10)love you nanna \n" +
          "11)betta send me anime video\n" +
          "12)raya birthday video \n" +
          "13)unique pic\n" +
          "14)say sorry \n" +
          "15) honey birthday \n" +
          "16)betta tell me truths about me \n" +
          "17)when did we first met (or) when did we first met my life\n" +
          "18)betta give me flower link \n" +
          "19)betta tell me your story \n" 
        
          
      };
    }
    if (msg.includes('hi') || msg.includes('hey')) {
      return { type: 'text', content: 'Hello! How can I help you today?' };
    }
    if (msg.includes('date')) {
      return { type: 'text', content: "Today's date is " + new Date().toLocaleDateString() };
    }
    if (msg.includes('time')) {
      return { type: 'text', content: 'The current time is ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    }
    if (msg.includes('who are you') || msg.includes('your name') || msg.includes('what are you')) {
      return { type: 'text', content: 'I am ChatBox, your friendly virtual assistant!' };
    }
    if (msg.includes('weather')) {
      return { type: 'text', content: 'I cannot check the real-time weather right now, but I hope it is sunny where you are!' };
    }
    if (msg.includes('thank')) {
      return { type: 'text', content: 'You are very welcome!' };
    }
    if (msg.includes('bye') || msg.includes('goodbye')) {
      return { type: 'text', content: 'Goodbye! Have a great day ahead!' };
    }
    if (msg.includes('who is raya') || msg.includes('raya means') || msg.includes('what is raya')) {
      return { type: 'text', content: 'Raya is a beautiful name that means Queen or Goddess and that connected two names 💗' };
    }
    if (msg.includes('raya day')) {
      return { type: 'text', content: 'Raya day is on 18th October 💗' };
    }
    if (msg.includes('who created chatbot')) {
      return { type: 'text', content: 'Chatbot is created by RAYA!' };
    }
    if (msg.includes('what is raya fav food') || msg.includes('whats honey fav food')) {
      return { type: 'text', content: 'Raya fav food is Sorrel leaves' };
    }
    if (msg.includes('honeys fav sweet') || msg.includes('fav sweet')) {
      return { type: 'text', content: 'honey fav sweet is Rasagulla' };
    }
    if (msg.includes('betta tell me truths about me')) {
      return {
        type: 'text',
        content:
          "okay nanna🤭 . 1) Niku kaalu noppi lu ravatledha ..? Enduk ante nah burra lo neh thirugutha untav kadha \n" +
          "2) Newton poyadu kabati saripoyidhi...Ledu ante niku gravity undhi anukuntaru Becoz antha attract untav kabati bangaram"
      };
    }
    if (msg.includes('when did we first met')) {
      return { type: 'text', content: 'raya first met was in childhood school days , both playing games and both liking each other in childhood' };
    }
    if (msg.includes('when she birthday date') || msg.includes('honey birthday')) {
      return { type: 'text', content: 'Raya birthday date is 27th October ' };
    }
    if (msg.includes('betta give me flower link')) {
      return { type: 'text', content: 'https://glowingflowertoraya.netlify.app/' };
    }
    if (msg.includes('betta give me my fav pic') || msg.includes('betta fav pic') || msg.includes('my fav pic') || msg.includes('send me fav pic')) {
      return { type: 'image', key: 'clgpic' };
    }
    if (msg.includes('betta can you dance for me') || msg.includes('betta dance') || msg.includes('send me dance video')) {
      return { type: 'video', key: 'rayadance' };
    }
    if (msg.includes('give me fav video of betta') || msg.includes('betta video') || msg.includes('send me fav video')) {
      return { type: 'video', key: 'betta' };
    }
    if (msg.includes('give me images of betta') || msg.includes('betta pics') || msg.includes('send me betta image') || msg.includes('send me betta pic')) {
      return { type: 'image', key: 'chintu1' };
    }
    if (msg.includes('give me more images of betta') || msg.includes('betta more pics') || msg.includes('send me more betta images')) {
      return { type: 'image', key: 'chintu2' };
    }
    if (msg.includes('love uh') || msg.includes('love you betta') || msg.includes('love you nanna') || msg.includes('love you') || msg.includes('love uh nanna')) {
      return { type: 'text', content: 'I love you tooooo bangarammm💗💑 ' };
    }
    if (msg.includes('raya send me anime video') || msg.includes('betta send me anime video') || msg.includes('send me anime video')) {
      return { type: 'video', key: 'anime' };
    }
    if (msg.includes('raya birthday video') || msg.includes('send raya birthday video')) {
      return { type: 'video', key: 'rayafav' };
    }
    if (msg.includes('unique pic')) {
      return { type: 'image', key: 'lovely' };
    }
    if (msg.includes('say sorry') || msg.includes('say sorry to me')) {
      return { type: 'text', content: 'sorry nanna sorry bangaram💖' };
    }
    if (msg.includes('betta tell me your story') || msg.includes('tell me your story')) {
      return {
        type: 'text',
        content:
          "When I was a kid, I saw you honey, you're looking beautiful ✨. Actually, on that day my eyes sparkled like this ✨ when I saw you for the first time 🤭\n" +
          "Next day I didn't remember that because I'm a kid. Then, in the following days, we both started liking each other and became more than best friends 💗✨. We talked so much and I didn't say it in words, but my heart said this 💗💗💗 🤭👩‍❤️‍👨🤭\n" +
          "I thought every second, who is this girl who cares about me so much? I never imagined anyone like you 💎. I was shocked that someone could like me, care for me, and be there for me 👩‍❤️‍👨🤭\n" +
          "During my Intermediate studies in Ponnuru, I called you every day and told you about my daily vlogs 💝. Even though I didn't say it directly, my heart was saying: I love you sooooo much 💎🤭👩‍❤️‍👨\n" +
          "After I completed my Intermediate studies and came to Guntur, we couldn't stop talking. Every day and every night we spent hours talking to each other 🤭\n" +
          "Before you entered my life, I felt unlucky, useless, and ugly.\n" +
          "Then you entered my life, my lady luck 💗💗💗🤭👩‍❤️‍👨🤭. You changed me completely.\n" +
          "Even today, one line stays in my mind every second: I am so lucky to have you. I love you so much, Bangaram ❤️\n" +
          "I love your smile, your face, and everything about you ❤️"
      };
    }

    return { type: 'text', content: "I'm not sure how to respond to that, but I am here to chat!" };
  }
};

export default Chatbot;
