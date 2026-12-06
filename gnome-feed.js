// Add members here, then add their posts below. Dates sort newest first.
// Media: [{type:'image',src:'photo.webp',alt:'Description'}] or [{type:'video',src:'video.mp4'}]
// Announcements: {type:'announcement',date:'2026-12-06T12:00:00',text:'Name has joined the group.'}
window.gnomeData = {
  members: {
    anya: {name:'Anya Pendragon',role:'Administrator',image:'anya-pfp.png'},
    galen: {name:'Sir Galen Knight',role:'Moderator',image:'galen-pfp.png'},
    magnes: {name:'Magnes Magnessun',role:'Member',image:'magnes-pfp.png'},
    marla: {name:'Marla Al-Vutha',role:'Member',image:'marla-pfp.png'},
    munthrex: {name:'Munthrex',role:'Member',image:'munthrex-pfp.png'},
    tally: {name:'Thalia “Tally” Wayland',role:'Member',image:'tally-pfp.png'},
    spud: {name:'Grandpa Spud',role:'Member',image:'spud-pfp.png'}
  },
  posts: [
    {"author": "tally", "date": "2026-12-05T21:35:00", "label": "Shared a video", "text": "A little something for these long winter evenings. ❄️\n\nStopping by Woods on a Snowy Evening by Robert Frost", "media": [{"type": "video", "src": "tally-snowy-evening.mp4"}]},
    {"author": "magnes", "date": "2026-12-05T21:20:00", "label": "Shared a song", "text": "@Thalia “Tally” Wayland\nMade me think of you. 😉", "link": {"label": "♫ Listen on YouTube", "url": "https://www.youtube.com/watch?v=5AgDZcM8In8"}, "comments": [{"author": "tally", "text": "Aww, Magnes, that's so sweet! ❤️"}, {"author": "marla", "text": "Really?"}, {"author": "anya", "text": "Oh... you know that's public, right?"}, {"author": "galen", "text": "Run Magnes!"}, {"author": "marla", "text": "@Magnes Have you met Vilkan?", "media": [{"type": "image", "src": "marla-vilkan.png", "alt": "Vilkan carrying Marla in a tavern"}]}]},
    {"author": "munthrex", "date": "2026-12-05T21:05:00", "label": "Shared a memory", "text": "I came across this little treasure while sorting through some old belongings. Anya, age six. She was particularly fond of that dagger.", "media": [{"type": "image", "src": "anya-age-six.png", "alt": "Six-year-old Anya with Diya"}], "comments": [{"author": "anya", "text": "DIYA! DELETE THAT!"}, {"author": "magnes", "text": "Oh, this is magnificent."}, {"author": "galen", "text": "You were quite adorable."}, {"author": "anya", "text": "GALEN! NOT HELPING!"}, {"author": "marla", "text": "I particularly approve of the dagger."}, {"author": "tally", "text": "Are there more pictures?"}, {"author": "munthrex", "text": "Several albums, actually."}, {"author": "anya", "text": "I am shutting down this group."}]},
    {author:'anya',pinned:true,date:'2026-12-05T19:00:00',label:'Group announcement',text:'Welcome to the Gnome-net Chronicles! A little corner of Aldaria for sharing adventures, memories and questionable decisions.',comments:[{author:'galen',text:'I trust there will be some rules.'},{author:'anya',text:'Of course.'},{author:'magnes',text:'This should be entertaining.'}]},
    {type:'announcement',date:'2026-12-05T18:59:00',text:'Anya Pendragon created the group.'}
  ]
};
