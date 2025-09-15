const movies = [
  {
    id: 1,
    title: 'Ant-Man and the Wasp: Quantumania HINDI',
    year: 2008,
    rating: 9.0,
	poster: "https://thecosmiccircus.com/wp-content/uploads/2023/02/quantumania-e1676566006666.jpg",
    overview: "Batman raises the stakes in his war on crime..."
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    poster: "https://static0.srcdn.com/wordpress/wp-content/uploads/2019/12/Inception.jpg",
    overview: "A thief who steals corporate secrets through dream-sharing..."
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    poster: "https://m.media-amazon.com/images/S/pv-target-images/14db27b1570a8703e3975fddaa6b624bb2ca77ac7dbff925802102995b46420d.jpg",
    overview: "A team of explorers travel through a wormhole in space..."
  },
  {
    id: 4,
    title: "JumanJI-3",
    year: 1999,
    rating: 8.7,
    poster: "https://mediavideo.blastingnews.com/p/4/2019/04/12/7c57b3d1-7aba-4686-bb1c-239fffd666fc.jpg",
    overview: "A hacker discovers the world is a simulation..."
  },
  {
    id: 5,
    title: "Avatar",
    year: 2009,
    rating: 7.8,
    poster: "https://m.media-amazon.com/images/S/pv-target-images/16627900db04b76fae3b64266ca161511422059cd24062fb5d900971003a0b70._SX1080_FMjpg_.jpg",
    overview: "On the lush alien world of Pandora, humans clash with Na'vi..."
  },
  {
    id: 6,
    title: "Avengers: Endgame",
    year: 2019,
    rating: 8.4,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn_SMWSRj6PFLBLg1egL9_ozGVJWr1-4Y14A&s",
    overview: "The Avengers assemble once more to undo Thanos' actions..."
  },
  {
    id: 7,
    title: "Joker",
    year: 2019,
    rating: 8.5,
    poster: "https://m.media-amazon.com/images/M/MV5BOTU0ZGVmY2MtMTM1OS00YmNlLWE1NGUtMGYyMjI1MjY1NWUzXkEyXkFqcGdeQWFybm8@._V1_.jpg",
    overview: "In Gotham, Arthur Fleck, a failed comedian, spirals into madness..."
  },
  {
    id: 8,
    title: "Fight Club",
    year: 1999,
    rating: 8.8,
    poster: "https://m.media-amazon.com/images/M/MV5BMjk3NTYyMzc4Nl5BMl5BanBnXkFtZTcwODU3ODMzMw@@._V1_.jpg",
    overview: "An insomniac office worker forms an underground fight club..."
  },
  {
    id: 9,
    title: "Lord of the streets",
    year: 1994,
    rating: 8.9,
    poster: "https://image.tmdb.org/t/p/original/32GH8Mi4GmTPIQyd6IW1FFrHWrj.jpg",
    overview: "The lives of two mob hitmen, a boxer, and others intertwine..."
  },
  {
    id: 10,
    title: "Spider-Man: No Way Home",
    year: 2021,
    rating: 5.0,
    poster: "https://d32qys9a6wm9no.cloudfront.net/images/movies/backdrop/3c/444435cf171225833e0d564c0eb6acdb_1280x720.jpeg?t=1647399169",
    overview: "Peter Parker seeks help after his identity is exposed..."
  },
  
  {
    id: 11,
    title: "Black Panther",
    year: 2018,
    rating: 7.3,
    poster: "https://static0.thetravelimages.com/wordpress/wp-content/uploads/2025/02/shutterstock_2411110937.jpg",
    overview: "T’Challa returns home to Wakanda to take his rightful place as king but faces a powerful enemy."
  },
  
  {
    id: 12,
    title: "Doctor Strange",
    year: 2016,
    rating: 7.5,
    poster: "https://images.thedirect.com/media/article_full/strange3.jpg",
    overview: "A brilliant surgeon turns to mystic arts after a career-ending accident."
  },
  
   {
    id: 13,
    title: "Iron Man",
    year: 2008,
    rating: 7.9,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdlG_b73nyc6U01IaVcuIXVqt4GuMe28IlZg&s",
    overview: "After being held captive, billionaire engineer Tony Stark creates a high-tech suit of armor to fight evil."
  },
  
  {
    id: 14,
    title: "Captain America: Civil War",
    year: 2016,
    rating: 7.6,
    poster: "https://theupsidenews.com/wp-content/uploads/2016/05/captain-america-civil-war-poster-fea-1200x737.jpg",
    overview: "The Avengers are divided into opposing factions after political interference arises."
  },
  
  {
    id: 15,
    title: "Guardians of the Galaxy",
    year: 2014,
    rating: 8.0,
    poster: "https://img10.hotstar.com/image/upload/f_auto,q_auto/sources/r1/cms/prod/7475/1557475-i-e371b3e8fdb4",
    overview: "A group of intergalactic criminals must pull together to stop a fanatical warrior."
  },
  
  {
    id: 16,
    title: "squid game",
    year: 2017,
    rating: 7.9,
    poster: "https://m.media-amazon.com/images/M/MV5BMTg5NjY0NGEtMDFhOS00MzJiLTg1NWEtZDhhNWQ5MmE4ZWIxXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    overview: "Thor must escape imprisonment to save Asgard from Hela and the impending Ragnarok."
  },
  
  {
    id: 17,
    title: "Shang-Chi and the Legend of the Ten Rings",
    year: 2021,
    rating: 7.7,
    poster: "https://m.media-amazon.com/images/S/pv-target-images/a5da48d45d82cc4c078e106ffdc403be2767acc8c3c1be5a2c4b3117f0105607.jpg",
    overview: "Shang-Chi must confront the past he thought he left behind when he is drawn into the web of the Ten Rings."
  },
  
   {
    id: 18,
    title: "The Batman",
    year: 2022,
    rating: 8.0,
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkPwM75aV9mATw-DrtFuZulYAuJ5OT3XA9rw&s",
    overview: "Batman ventures into Gotham City's underworld when a sadistic killer leaves behind a trail of cryptic clues."
  },
  
  {
    id: 19,
    title: "Dune",
    year: 2021,
    rating: 8.1,
    poster: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1605220/capsule_616x353.jpg?t=1733479296",
    overview: "A young nobleman becomes the messiah of nomads on a desert planet that has giant worms and precious spice."
  },
  
   {
    id: 20,
    title: "Oppenheimer",
    year: 2023,
    rating: 8.5,
    poster: "https://images.indianexpress.com/2023/05/nolan-movie.jpg",
    overview: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb."
  },
  
  {
  id: 21,
  title: "Deadpool & Wolverine",
  year: 2024,
  rating: 8.2,
  poster: "https://img10.hotstar.com/image/upload/f_auto,q_auto/sources/r1/cms/prod/7497/1731416817497-i",
  overview: "Deadpool teams up with Wolverine in a multiverse adventure filled with action, chaos, and humor."
}
];

// const movies{ 
    // title: "Shutter Island", 
    // overview: "A U.S. Marshal investigates the disappearance of a murderer who escaped from a hospital for the criminally insane.", 
    // rating: 8.2, 
    // image: "https://image.tmdb.org/t/p/w500/kve20tXwUZpu4GUX8l6X7Z4jmL6.jpg" 
  // },
  // { 
    // title: "Fight Club", 
    // overview: "An insomniac office worker and a soapmaker form an underground fight club that evolves into something much more.", 
    // rating: 8.8, 
    // image: "https://image.tmdb.org/t/p/w500/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg" 
  // },
   // { 
    // title: "Titanic", 
    // overview: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious Titanic.", 
    // rating: 7.8, 
    // image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg" 
  // },
  // { 
    // title: "The Wolf of Wall Street", 
    // overview: "Based on the true story of Jordan Belfort, a wealthy stockbroker who falls into a world of crime and corruption.", 
    // rating: 8.2, 
    // image: "https://image.tmdb.org/t/p/w500/sOxr33wnRuKazR9ClHek73T8qnK.jpg" 
  // },
  // { 
    // title: "Whiplash", 
    // overview: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams are mentored by an abusive instructor.", 
    // rating: 8.5, 
    // image: "https://image.tmdb.org/t/p/w500/oPxnRhyAIzJKGUEdSiwTJQBa3NM.jpg" 
  // },
  // { 
    // title: "The Social Network", 
    // overview: "The story of how Mark Zuckerberg created Facebook and faced legal and personal challenges.", 
    // rating: 7.7, 
    // image: "https://image.tmdb.org/t/p/w500/n0ybibhJtQ5icDqTp8eRytcIHJx.jpg" 
  // },
  // { 
    // title: "Parasite", 
    // overview: "A poor family schemes to become employed by a wealthy household and infiltrates their lives.", 
    // rating: 8.6, 
    // image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" 
  // },
  // { 
    // title: "Mad Max: Fury Road", 
    // overview: "In a post-apocalyptic wasteland, Max teams up with Furiosa to flee from a tyrant and his army.", 
    // rating: 8.1, 
    // image: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg" 
  // },
  // { 
    // title: "La La Land", 
    // overview: "A jazz musician and an aspiring actress fall in love but struggle to maintain their relationship while pursuing dreams.", 
    // rating: 8.0, 
    // image: "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg" 
  // },
  // { 
    // title: "Django Unchained", 
    // overview: "With the help of a German bounty hunter, a freed slave sets out to rescue his wife from a brutal plantation owner.", 
    // rating: 8.4, 
    // image: "https://image.tmdb.org/t/p/w500/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg" 
  // }