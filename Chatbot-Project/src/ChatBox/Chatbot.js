const Chatbot = {
  getResponse: (userMsg) => {
    const msg = userMsg.toLowerCase().trim();

    if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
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
    if (msg.includes('what is raya fav food')||msg.includes('fav food')) {
      return { type: 'text', content: 'Raya fav food is Sorrel leaves' };
    }
    if (msg.includes('bangaram what is your fav sweet') ||msg.includes('fav sweet')) {
      return { type: 'text', content: 'bangaram fav sweet is Rasagulla' };
    }
    if (msg.includes('when raya first met')) {
      return { type: 'text', content: 'raya first met was in childhood school days , both playing games and both liking each other in childhood' };
    }
    if (msg.includes('when she birthday date') || msg.includes('my birthday')) {
      return { type: 'text', content: 'Raya birthday date is 27th October ' };
    }
    if (msg.includes('betta give me my fav pic') || msg.includes('betta fav pic') || msg.includes('my fav pic')  || msg.includes('send me fav pic')) {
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
    if (msg.includes('love uh') || msg.includes('love you betta') || msg.includes('Love you nanna') || msg.includes('love you') || msg.includes('Love uh nanna')) {
      return { type: 'text', content: 'I love you tooooo bangarammm💗💑 ' };
    }
    if (msg.includes('raya send me anime video') || msg.includes('betta send me anime video') || msg.includes('send me anime video')) {
      return { type: 'video', key: 'anime' };
    }
    if (msg.includes('raya birthday video') || msg.includes('send raya birthday video')) {
      return { type: 'video', key: 'rayafav' };
    }
    if (msg.includes('exhibition pic') || msg.includes('unique pic') || msg.includes('exhibition photo') || msg.includes('send exhibition pic')) {
      return { type: 'image', key: 'lovely' };
    }
    if (msg.includes('generate image') || msg.includes('generate pic') || msg.includes('generate picture') || msg.includes('make image') || msg.includes('make pic')) {
      return { type: 'image', key: 'lovely' };
    }
    if (msg.includes('generate video') || msg.includes('make video') || msg.includes('send video')) {
      return { type: 'video', key: 'rayadance' };
    }
    if (msg.includes('sorry bol') || msg.includes('say sorry to me')) {
      return { type: 'text', content: 'sorry nanna sorry' };
    }

    return { type: 'text', content: "I'm not sure how to respond to that, but I am here to chat!" };
  }
};

export default Chatbot;
