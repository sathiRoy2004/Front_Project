const INITIAL_MOVIES = [
  {
    imdbID: "tt1",
    Title: "Jawan",
    Year: "2023",
    Rated: "UA",
    Released: "07 Sep 2023",
    Runtime: "169 min",
    Genre: "Action, Thriller",
    Director: "Atlee",
    Writer: "Atlee, Ramanagirivasan",
    Actors: "Shah Rukh Khan, Nayanthara, Vijay Sethupathi",
    Plot: "A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in the society.",
    Language: "Hindi",
    Country: "India",
    Awards: "14 wins & 22 nominations",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3giEteXGggow1hYtpRIuy3bDLO_Z9aoximYp_tuFK0Bb0N_fnmPaChKv1l_mgBxiiOwN3&s=10",
    Ratings: [{ Source: "Internet Movie Database", Value: "7.1/10" }],
    imdbRating: "7.1",
    Type: "movie",
    BoxOffice: "$135,000,000"
  },
  {
    imdbID: "tt2",
    Title: "Pathaan",
    Year: "2023",
    Rated: "UA",
    Released: "25 Jan 2023",
    Runtime: "146 min",
    Genre: "Action, Adventure, Thriller",
    Director: "Siddharth Anand",
    Writer: "Shridhar Raghavan, Abbas Dalal, Siddharth Anand",
    Actors: "Shah Rukh Khan, Deepika Padukone, John Abraham",
    Plot: "An Indian spy takes on the leader of a group of mercenaries who have nefarious plans to target his homeland.",
    Language: "Hindi",
    Country: "India",
    Awards: "14 wins & 23 nominations",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPUPr7V5Cpug9I2nvVd6fhMEdfKhVxUpyZbmvVIwLTBA&s=10",
    Ratings: [{ Source: "Internet Movie Database", Value: "5.9/10" }],
    imdbRating: "5.9",
    Type: "movie",
    BoxOffice: "$130,000,000"
  },
  {
    imdbID: "tt3",
    Title: "Dangal",
    Year: "2016",
    Rated: "U",
    Released: "21 Dec 2016",
    Runtime: "161 min",
    Genre: "Action, Biography, Drama",
    Director: "Nitesh Tiwari",
    Writer: "Piyush Gupta, Shreyas Jain, Nikhil Mehrotra",
    Actors: "Aamir Khan, Sakshi Tanwar, Fatima Sana Shaikh",
    Plot: "Former wrestler Mahavir Singh Phogat and his two wrestler daughters struggle towards glory at the Commonwealth Games in the face of societal oppression.",
    Language: "Hindi",
    Country: "India",
    Awards: "23 wins & 6 nominations",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrAj3X3l8pHj2TRRj7XL_6dz-pzxXeM6fZfKxhESWAKXnDJUMv7rA8BwMIbJSsfSHpHWrh&s=10",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.3/10" }],
    imdbRating: "8.3",
    Type: "movie",
    BoxOffice: "$330,000,000"
  },
  {
    imdbID: "tt4",
    Title: "Oppenheimer",
    Year: "2023",
    Rated: "R",
    Released: "21 Jul 2023",
    Runtime: "180 min",
    Genre: "Biography, Drama, History",
    Director: "Christopher Nolan",
    Writer: "Christopher Nolan, Kai Bird, Martin Sherwin",
    Actors: "Cillian Murphy, Emily Blunt, Matt Damon",
    Plot: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
    Language: "English",
    Country: "United States, United Kingdom",
    Awards: "Won 7 Oscars. 333 wins & 385 nominations total",
    Poster: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.3/10" }],
    imdbRating: "8.3",
    Type: "movie",
    BoxOffice: "$964,464,185"
  },
  {
    imdbID: "tt5",
    Title: "Dune: Part Two",
    Year: "2024",
    Rated: "PG-13",
    Released: "01 Mar 2024",
    Runtime: "166 min",
    Genre: "Action, Adventure, Drama",
    Director: "Denis Villeneuve",
    Writer: "Denis Villeneuve, Jon Spaihts, Frank Herbert",
    Actors: "Timothée Chalamet, Zendaya, Rebecca Ferguson",
    Plot: "Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.",
    Language: "English",
    Country: "United States, Canada",
    Awards: "1 win",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHtBGsnxOoEQAsboEspaPoElQT-Z4wtTikQ45Hrb3x_6NvjOw607ZrPxk&s=10",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.6/10" }],
    imdbRating: "8.6",
    Type: "movie",
    BoxOffice: "$711,844,358"
  },
  {
    imdbID: "tt6",
    Title: "Inception",
    Year: "2010",
    Rated: "PG-13",
    Released: "16 Jul 2010",
    Runtime: "148 min",
    Genre: "Action, Adventure, Sci-Fi",
    Director: "Christopher Nolan",
    Writer: "Christopher Nolan",
    Actors: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
    Plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    Language: "English, Japanese, French",
    Country: "United States, United Kingdom",
    Awards: "Won 4 Oscars. 157 wins & 220 nominations total",
    Poster: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.8/10" }],
    imdbRating: "8.8",
    Type: "movie",
    BoxOffice: "$839,030,630"
  },
  {
    imdbID: "tt7",
    Title: "3 Idiots",
    Year: "2009",
    Rated: "UA",
    Released: "25 Dec 2009",
    Runtime: "170 min",
    Genre: "Comedy, Drama",
    Director: "Rajkumar Hirani",
    Writer: "Rajkumar Hirani, Abhijat Joshi, Chetan Bhagat",
    Actors: "Aamir Khan, Madhavan, Mona Singh",
    Plot: "Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend who inspired them to think differently.",
    Language: "Hindi, English",
    Country: "India",
    Awards: "66 wins & 24 nominations",
    Poster: "https://xvihiyosenhiwfgslfex.supabase.co/storage/v1/object/public/story-images/blog-images/1752325810588-eufpoihoaxs.jpg",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.4/10" }],
    imdbRating: "8.4",
    Type: "movie",
    BoxOffice: "$65,341,200"
  },
  {
    imdbID: "tt8",
    Title: "The Batman",
    Year: "2022",
    Rated: "PG-13",
    Released: "04 Mar 2022",
    Runtime: "176 min",
    Genre: "Action, Crime, Drama",
    Director: "Matt Reeves",
    Writer: "Matt Reeves, Peter Craig, Bob Kane",
    Actors: "Robert Pattinson, Zoë Kravitz, Jeffrey Wright",
    Plot: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
    Language: "English, Spanish, Latin",
    Country: "United States",
    Awards: "Nominated for 3 Oscars. 39 wins & 165 nominations total",
    Poster: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    Ratings: [{ Source: "Internet Movie Database", Value: "7.8/10" }],
    imdbRating: "7.8",
    Type: "movie",
    BoxOffice: "$771,061,112"
  },
  {
    imdbID: "tt9",
    Title: "K.G.F: Chapter 2",
    Year: "2022",
    Rated: "UA",
    Released: "14 Apr 2022",
    Runtime: "168 min",
    Genre: "Action, Crime, Drama",
    Director: "Prashanth Neel",
    Writer: "Prashanth Neel",
    Actors: "Yash, Sanjay Dutt, Raveena Tandon",
    Plot: "In the blood-soaked Kolar Gold Fields, Rocky's name strikes fear into his foes. While his allies look up to him, the government sees him as a threat to law and order.",
    Language: "Kannada",
    Country: "India",
    Awards: "10 wins & 7 nominations",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToJ2MUilZyw-kpIINa_0uJmSdXQKFST9JML9khc73A6dJllEDuuPvLuITl&s=10",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.3/10" }],
    imdbRating: "8.3",
    Type: "movie",
    BoxOffice: "$160,000,000"
  },
  {
    imdbID: "tt10",
    Title: "Interstellar",
    Year: "2014",
    Rated: "PG-13",
    Released: "07 Nov 2014",
    Runtime: "169 min",
    Genre: "Adventure, Drama, Sci-Fi",
    Director: "Christopher Nolan",
    Writer: "Jonathan Nolan, Christopher Nolan",
    Actors: "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
    Plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    Language: "English",
    Country: "United States, United Kingdom, Canada",
    Awards: "Won 1 Oscar. 44 wins & 148 nominations total",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSkUqb-86cLqozgook0Yj9QkHHAiSEqNGoHe3CgZYIrjuH8fOVC0kcKexd&s=10",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.7/10" }],
    imdbRating: "8.7",
    Type: "movie",
    BoxOffice: "$733,802,604"
  },
  {
    imdbID: "tt11",
    Title: "Mirzapur: The Movie",
    Year: "2026",
    Rated: "A",
    Released: "2026",
    Runtime: "150 min",
    Genre: "Action, Crime, Drama",
    Director: "Gurmmeet Singh",
    Writer: "Puneet Krishna, Vineet Krishna",
    Actors: "Pankaj Tripathi, Ali Fazal, Divyenndu",
    Plot: "The cinematic continuation of the epic saga of power, revenge, and politics in the lawless city of Mirzapur.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQczGEJAOLiR5kNBAqH0P-inJSG_VvBvKQt9vJg9CqvVu5Omy4mQUJfjjw&s=10",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.9/10" }],
    imdbRating: "8.9",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt12",
    Title: "Spider-Man: Brand New Day",
    Year: "2026",
    Rated: "PG-13",
    Released: "2026",
    Runtime: "145 min",
    Genre: "Action, Adventure, Fantasy",
    Director: "Destin Daniel Cretton",
    Writer: "Chris McKenna, Erik Sommers",
    Actors: "Tom Holland, Zendaya",
    Plot: "Following the events of No Way Home, Peter Parker navigates his new life in New York City, forgotten by those he loves, while a new threat emerges.",
    Language: "English",
    Country: "United States",
    Awards: "N/A",
    Poster: "https://thumb.wikimedia.org/wikipedia/en/thumb/9/9a/Spider-Man_Brand_New_Day_poster.jpg/250px-Spider-Man_Brand_New_Day_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.5/10" }],
    imdbRating: "8.5",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt13",
    Title: "Toxic: A Fairy Tale for Grown-ups",
    Year: "2026",
    Rated: "A",
    Released: "10 Apr 2026",
    Runtime: "160 min",
    Genre: "Action, Drama, Thriller",
    Director: "Geetu Mohandas",
    Writer: "Geetu Mohandas",
    Actors: "Yash, Kiara Advani",
    Plot: "An action-packed fairy tale for grown-ups exploring the dark and gritty underworld.",
    Language: "Kannada, Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvWdzW_cy6B25hkoydXRjTPC0ZKNoB6US8RcsOCCAB01I9WnLyzNvyf_w&s=10",
    Ratings: [{ Source: "Internet Movie Database", Value: "8.8/10" }],
    imdbRating: "8.8",
    Type: "movie",
    BoxOffice: "N/A"
  }
,
  {
    imdbID: "tt14",
    Title: "Dhurandhar",
    Year: "2024",
    Rated: "UA",
    Released: "N/A",
    Runtime: "120 min",
    Genre: "Action, Comedy",
    Director: "Unknown",
    Writer: "Unknown",
    Actors: "Local Stars",
    Plot: "A popular entry in the Action genre.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BMmEzMzM1OGMtMDVkYS00NGMwLTgyNzAtZjgyNWU4NTlhZDc4XkEyXkFqcGc@._V1_.jpg",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt15",
    Title: "Dhurandhar 2",
    Year: "2025",
    Rated: "UA",
    Released: "N/A",
    Runtime: "120 min",
    Genre: "Action, Comedy",
    Director: "Unknown",
    Writer: "Unknown",
    Actors: "Local Stars",
    Plot: "The sequel to Dhurandhar.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BNzdkNjAxNWMtNWY3My00NTI1LTg2YWQtOGI3MDA0NzdhMjEyXkEyXkFqcGc@._V1_.jpg",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt16",
    Title: "Godari Gattupaina",
    Year: "2026",
    Rated: "UA",
    Released: "N/A",
    Runtime: "120 min",
    Genre: "Drama, Romance",
    Director: "Unknown",
    Writer: "Unknown",
    Actors: "Telugu Stars",
    Plot: "A popular entry in the Drama genre.",
    Language: "Telugu",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BOTcxNTRhMTItN2YzNS00ODhmLWIzODUtNTFiNmU1Yzg3Njc1XkEyXkFqcGc@._V1_.jpg",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt17",
    Title: "Pushpa: The Rise",
    Year: "2021",
    Rated: "UA",
    Released: "N/A",
    Runtime: "179 min",
    Genre: "Action, Crime, Drama",
    Director: "Sukumar",
    Writer: "Sukumar",
    Actors: "Allu Arjun, Fahadh Faasil, Rashmika Mandanna",
    Plot: "A laborer rises through the ranks of a red sandalwood smuggling syndicate.",
    Language: "Telugu",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-hTPOBe2vBxZ9Co1q-Aw2PnU7hycdQXqD8Fbd6fJKZqTwTjWcIFrV5t8&s=10",
    Ratings: [{ Source: "IMDb", Value: "7.6/10" }],
    imdbRating: "7.6",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt18",
    Title: "Pushpa 2: The Rule",
    Year: "2024",
    Rated: "UA",
    Released: "N/A",
    Runtime: "180 min",
    Genre: "Action, Crime, Thriller",
    Director: "Sukumar",
    Writer: "Sukumar",
    Actors: "Allu Arjun, Fahadh Faasil, Rashmika Mandanna",
    Plot: "The sequel to Pushpa: The Rise.",
    Language: "Telugu",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcBc86YlOMFJz_rGeYh08BnuiiwNuAGiO71ez3-BQj9Q&s=10",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt19",
    Title: "Animal",
    Year: "2023",
    Rated: "A",
    Released: "N/A",
    Runtime: "201 min",
    Genre: "Action, Crime, Drama",
    Director: "Sandeep Reddy Vanga",
    Writer: "Sandeep Reddy Vanga",
    Actors: "Ranbir Kapoor, Anil Kapoor, Bobby Deol",
    Plot: "A son's love for his father becomes an obsession.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSioUet_1Mc9CmQZMp0EpxmZxyAKjChiteHqVpCdQS3MDXegSiQ8iTnItu0&s=10",
    Ratings: [{ Source: "IMDb", Value: "6.2/10" }],
    imdbRating: "6.2",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt20",
    Title: "Game Changer",
    Year: "2024",
    Rated: "UA",
    Released: "N/A",
    Runtime: "160 min",
    Genre: "Action, Drama, Thriller",
    Director: "S. Shankar",
    Writer: "Karthik Subbaraj",
    Actors: "Ram Charan, Kiara Advani",
    Plot: "An IAS officer aims to combat corrupt politicians by advocating for fair elections.",
    Language: "Telugu",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhsclKXyk1OENSPRasHMSpdFdVuRibZLx-A9PFZ1Sx37oPbSf57pPFp8SJ&s=10",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt21",
    Title: "Marco",
    Year: "2024",
    Rated: "UA",
    Released: "N/A",
    Runtime: "120 min",
    Genre: "Action, Thriller",
    Director: "Haneef Adeni",
    Writer: "Haneef Adeni",
    Actors: "Unni Mukundan",
    Plot: "A popular entry in the Action genre.",
    Language: "Malayalam",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BMDQwMDIzN2ItNTI4Yy00ZTYzLTgwMTItN2ZlYjg3NTFlOTBlXkEyXkFqcGc@._V1_.jpg",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt22",
    Title: "My Fault (Culpa Mia)",
    Year: "2023",
    Rated: "A",
    Released: "N/A",
    Runtime: "117 min",
    Genre: "Romance, Drama",
    Director: "Domingo González",
    Writer: "Mercedes Ron",
    Actors: "Nicole Wallace, Gabriel Guevara",
    Plot: "Noah has to leave her town, boyfriend and friends to move into her mom's new husband's mansion.",
    Language: "Spanish",
    Country: "Spain",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOUAi3zv4aoF2LOPpo6f81cE3_BgrB39qz_t8WC3t71A&s=10",
    Ratings: [{ Source: "IMDb", Value: "6.2/10" }],
    imdbRating: "6.2",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt23",
    Title: "Your Fault (Culpa Tuya)",
    Year: "2024",
    Rated: "A",
    Released: "N/A",
    Runtime: "120 min",
    Genre: "Romance, Drama",
    Director: "Domingo González",
    Writer: "Mercedes Ron",
    Actors: "Nicole Wallace, Gabriel Guevara",
    Plot: "The love between Noah and Nick seems unwavering despite the maneuvering of their parents.",
    Language: "Spanish",
    Country: "Spain",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdblg1uTvJjcbISihpRG0pZzeBZC_WRX8rFDQQJSQDLQ&s=10",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt24",
    Title: "Our Fault (Culpa Nuestra)",
    Year: "2025",
    Rated: "A",
    Released: "N/A",
    Runtime: "120 min",
    Genre: "Romance, Drama",
    Director: "Domingo González",
    Writer: "Mercedes Ron",
    Actors: "Nicole Wallace, Gabriel Guevara",
    Plot: "The finale to the Culpa Mia series.",
    Language: "Spanish",
    Country: "Spain",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnxp26w51a5yM-joynDo1OiStVzT-9cL4M7AWfar4X0Q&s=10",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt25",
    Title: "War",
    Year: "2019",
    Rated: "UA",
    Released: "N/A",
    Runtime: "154 min",
    Genre: "Action, Thriller",
    Director: "Siddharth Anand",
    Writer: "Aditya Chopra",
    Actors: "Hrithik Roshan, Tiger Shroff",
    Plot: "An Indian soldier is assigned to eliminate his former mentor.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhUsTuDrCbQsaBO926xoXwXS36xt9SwL32haHBzsW_8_AdXhagWE_ru5ua&s=10",
    Ratings: [{ Source: "IMDb", Value: "6.5/10" }],
    imdbRating: "6.5",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt26",
    Title: "War 2",
    Year: "2025",
    Rated: "UA",
    Released: "N/A",
    Runtime: "150 min",
    Genre: "Action, Thriller",
    Director: "Ayan Mukerji",
    Writer: "Aditya Chopra",
    Actors: "Hrithik Roshan, Jr. NTR",
    Plot: "Sequel to War (2019).",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnxp26w51a5yM-joynDo1OiStVzT-9cL4M7AWfar4X0Q&s=10",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt27",
    Title: "Fighter",
    Year: "2024",
    Rated: "UA",
    Released: "N/A",
    Runtime: "166 min",
    Genre: "Action, Thriller",
    Director: "Siddharth Anand",
    Writer: "Siddharth Anand",
    Actors: "Hrithik Roshan, Deepika Padukone",
    Plot: "Top IAF aviators come together in the face of imminent danger.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://i.pinimg.com/736x/cc/61/68/cc61688a82c5ce7a5de92e11cd85646f.jpg",
    Ratings: [{ Source: "IMDb", Value: "6.5/10" }],
    imdbRating: "6.5",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt28",
    Title: "12th Fail",
    Year: "2023",
    Rated: "U",
    Released: "N/A",
    Runtime: "147 min",
    Genre: "Biography, Drama",
    Director: "Vidhu Vinod Chopra",
    Writer: "Vidhu Vinod Chopra",
    Actors: "Vikrant Massey, Medha Shankar",
    Plot: "The real-life story of IPS Officer Manoj Kumar Sharma.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkTMUXGbny8ZjxH784XqVDOvjv56_J0cj-41LGMY-ibdybVT1fREXRKIV5&s=10",
    Ratings: [{ Source: "IMDb", Value: "8.9/10" }],
    imdbRating: "8.9",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt29",
    Title: "Venom: The Last Dance",
    Year: "2024",
    Rated: "PG-13",
    Released: "N/A",
    Runtime: "110 min",
    Genre: "Action, Sci-Fi",
    Director: "Kelly Marcel",
    Writer: "Kelly Marcel",
    Actors: "Tom Hardy",
    Plot: "Eddie and Venom are on the run.",
    Language: "English",
    Country: "USA",
    Awards: "N/A",
    Poster: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/aosm8NMQ3UyoBVpSxyimorCQykC.jpg",
    Ratings: [{ Source: "IMDb", Value: "6.2/10" }],
    imdbRating: "6.2",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt30",
    Title: "Furious 7",
    Year: "2015",
    Rated: "PG-13",
    Released: "N/A",
    Runtime: "137 min",
    Genre: "Action, Thriller",
    Director: "James Wan",
    Writer: "Chris Morgan",
    Actors: "Vin Diesel, Paul Walker",
    Plot: "Deckard Shaw seeks revenge against Dominic Toretto.",
    Language: "English",
    Country: "USA",
    Awards: "N/A",
    Poster: "https://www.tallengestore.com/cdn/shop/products/Fast_Furious_7_-_Paul_Walker_-_Vin_Diesel_-_Dwayne_Johnson_-_Hollywood_Action_Movie_Poster_dc9198b7-c29f-4725-910c-366cef8dc546.jpg?v=1582543223",
    Ratings: [{ Source: "IMDb", Value: "7.1/10" }],
    imdbRating: "7.1",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt31",
    Title: "The Fate of the Furious (Fast 8)",
    Year: "2017",
    Rated: "PG-13",
    Released: "N/A",
    Runtime: "136 min",
    Genre: "Action, Crime",
    Director: "F. Gary Gray",
    Writer: "Chris Morgan",
    Actors: "Vin Diesel, Dwayne Johnson",
    Plot: "When a mysterious woman seduces Dom into the world of terrorism.",
    Language: "English",
    Country: "USA",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDDkHHoZrc08gFseRQj8UiQ7yfuaxUCgvqpgHI9mlS_NCkHorCaSiu1Hk&s=10",
    Ratings: [{ Source: "IMDb", Value: "6.6/10" }],
    imdbRating: "6.6",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt32",
    Title: "F9: The Fast Saga",
    Year: "2021",
    Rated: "PG-13",
    Released: "N/A",
    Runtime: "143 min",
    Genre: "Action, Crime",
    Director: "Justin Lin",
    Writer: "Daniel Casey",
    Actors: "Vin Diesel, John Cena",
    Plot: "Dom and the crew must take on an international terrorist.",
    Language: "English",
    Country: "USA",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSioQDtfyFDyBmeExG1apU9OMfe7C2qj_5qoiw19eSHEjLfp_NbGWD8nvBc&s=10",
    Ratings: [{ Source: "IMDb", Value: "5.2/10" }],
    imdbRating: "5.2",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt33",
    Title: "Fast X",
    Year: "2023",
    Rated: "PG-13",
    Released: "N/A",
    Runtime: "141 min",
    Genre: "Action, Crime",
    Director: "Louis Leterrier",
    Writer: "Dan Mazeau",
    Actors: "Vin Diesel, Jason Momoa",
    Plot: "Dom Toretto and his family are targeted by the vengeful son of drug kingpin Hernan Reyes.",
    Language: "English",
    Country: "USA",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0ouVIUr6BU50a-LQCWgxtVkjxt1GrEbITzRrc2DUD6Ejra_hYUdIOdqQ&s=10",
    Ratings: [{ Source: "IMDb", Value: "5.8/10" }],
    imdbRating: "5.8",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt34",
    Title: "Money Heist",
    Year: "2017-2021",
    Rated: "A",
    Released: "N/A",
    Runtime: "70 min",
    Genre: "Action, Crime, Drama",
    Director: "Álex Pina",
    Writer: "Álex Pina",
    Actors: "Úrsula Corberó, Álvaro Morte",
    Plot: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history.",
    Language: "Spanish",
    Country: "Spain",
    Awards: "N/A",
    Poster: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
    Ratings: [{ Source: "IMDb", Value: "8.2/10" }],
    imdbRating: "8.2",
    Type: "series",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt35",
    Title: "The Boys",
    Year: "2019-",
    Rated: "A",
    Released: "N/A",
    Runtime: "60 min",
    Genre: "Action, Comedy, Crime",
    Director: "Eric Kripke",
    Writer: "Eric Kripke",
    Actors: "Karl Urban, Jack Quaid",
    Plot: "A group of vigilantes set out to take down corrupt superheroes.",
    Language: "English",
    Country: "USA",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB780ApzANMWpGYE3zKxYa8eQR0yspb2HdYkUT4bGizQ&s",
    Ratings: [{ Source: "IMDb", Value: "8.7/10" }],
    imdbRating: "8.7",
    Type: "series",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt36",
    Title: "Dragon Ball Super: Super Hero",
    Year: "2022",
    Rated: "PG-13",
    Released: "N/A",
    Runtime: "100 min",
    Genre: "Animation, Action",
    Director: "Tetsuro Kodama",
    Writer: "Akira Toriyama",
    Actors: "Masako Nozawa, Toshio Furukawa",
    Plot: "The Red Ribbon Army is back with new androids.",
    Language: "Japanese",
    Country: "Japan",
    Awards: "N/A",
    Poster: "https://wsrv.nl/?url=image.tmdb.org/t/p/w500/rugyJdeoJm7cSJL1q4jBpTNbxyU.jpg",
    Ratings: [{ Source: "IMDb", Value: "7.1/10" }],
    imdbRating: "7.1",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt37",
    Title: "Death Note",
    Year: "2006-2007",
    Rated: "A",
    Released: "N/A",
    Runtime: "24 min",
    Genre: "Animation, Crime, Drama",
    Director: "Tetsurō Araki",
    Writer: "Tsugumi Ohba",
    Actors: "Mamoru Miyano, Kappei Yamaguchi",
    Plot: "An intelligent high school student goes on a secret crusade to eliminate criminals.",
    Language: "Japanese",
    Country: "Japan",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTUwOTgzMTEyOF5BMl5BanBnXkFtZTgwNTk3MTM5MjI@._V1_FMjpg_UX1000_.jpg",
    Ratings: [{ Source: "IMDb", Value: "9.0/10" }],
    imdbRating: "9.0",
    Type: "series",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt38",
    Title: "Stand by Me Doraemon",
    Year: "2014",
    Rated: "U",
    Released: "N/A",
    Runtime: "95 min",
    Genre: "Animation, Comedy, Family",
    Director: "Tony Oliver",
    Writer: "Takashi Yamazaki",
    Actors: "Wasabi Mizuta",
    Plot: "Doraemon comes to help Nobita.",
    Language: "Japanese, Hindi",
    Country: "Japan",
    Awards: "N/A",
    Poster: "https://i.pinimg.com/736x/12/72/62/127262a0f2fd8701462adcf35283329f.jpg",
    Ratings: [{ Source: "IMDb", Value: "7.4/10" }],
    imdbRating: "7.4",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt39",
    Title: "Ben 10",
    Year: "2005-2008",
    Rated: "U",
    Released: "N/A",
    Runtime: "22 min",
    Genre: "Animation, Action, Sci-Fi",
    Director: "Scooter Tidwell",
    Writer: "Man of Action",
    Actors: "Tara Strong",
    Plot: "A boy discovers an alien watch that gives him powers.",
    Language: "English, Hindi",
    Country: "USA",
    Awards: "N/A",
    Poster: "https://theworldofnerds.com/cdn/shop/files/61.png?v=1771398134&width=1946",
    Ratings: [{ Source: "IMDb", Value: "7.5/10" }],
    imdbRating: "7.5",
    Type: "series",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt40",
    Title: "Pokémon: The First Movie",
    Year: "1998",
    Rated: "U",
    Released: "N/A",
    Runtime: "96 min",
    Genre: "Animation, Action, Adventure",
    Director: "Kunihiko Yuyama",
    Writer: "Takeshi Shudo",
    Actors: "Veronica Taylor",
    Plot: "Ash and friends must stop Mewtwo.",
    Language: "Japanese, English",
    Country: "Japan",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShgJI09AxKq2yKzHbY8vqpun2La-aNneWLoO9CjZ3Mo95HaLsFG7qRQ4Y&s=10",
    Ratings: [{ Source: "IMDb", Value: "6.2/10" }],
    imdbRating: "6.2",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt41",
    Title: "Crayon Shin-chan",
    Year: "1992-",
    Rated: "UA",
    Released: "N/A",
    Runtime: "24 min",
    Genre: "Animation, Comedy",
    Director: "Mitsuru Hongo",
    Writer: "Yoshito Usui",
    Actors: "Akiko Yajima",
    Plot: "The adventures of a mischievous 5-year-old.",
    Language: "Japanese, Hindi",
    Country: "Japan",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpA-syK8yXkb0FUbYrHqMp-lCJ_CTYOb_neBDdV5Q4CPjqHqARYZMUOR0&s=10",
    Ratings: [{ Source: "IMDb", Value: "8.0/10" }],
    imdbRating: "8.0",
    Type: "series",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt42",
    Title: "Bhagam Bhag",
    Year: "2006",
    Rated: "UA",
    Released: "N/A",
    Runtime: "159 min",
    Genre: "Comedy, Mystery",
    Director: "Priyadarshan",
    Writer: "Neeraj Vora",
    Actors: "Akshay Kumar, Govinda, Paresh Rawal",
    Plot: "Members of a theatre group get framed for a murder.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BMjIyNmJjMDYtNTFjOS00NDA0LWI1NTMtNjc5NDRkZWQ2NjMyXkEyXkFqcGc@._V1_.jpg",
    Ratings: [{ Source: "IMDb", Value: "6.5/10" }],
    imdbRating: "6.5",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt43",
    Title: "Phir Hera Pheri",
    Year: "2006",
    Rated: "U",
    Released: "N/A",
    Runtime: "153 min",
    Genre: "Comedy",
    Director: "Neeraj Vora",
    Writer: "Neeraj Vora",
    Actors: "Akshay Kumar, Suniel Shetty, Paresh Rawal",
    Plot: "Baburao, Raju and Shyam are living happily after having risen from rags to riches.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BMTNkZTExMWYtMGZjMy00NGUwLWJmMWEtOThjYmZjY2Q0N2M5XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    Ratings: [{ Source: "IMDb", Value: "7.2/10" }],
    imdbRating: "7.2",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt44",
    Title: "Chup Chup Ke",
    Year: "2006",
    Rated: "U",
    Released: "N/A",
    Runtime: "164 min",
    Genre: "Comedy, Drama",
    Director: "Priyadarshan",
    Writer: "Neeraj Vora",
    Actors: "Shahid Kapoor, Kareena Kapoor",
    Plot: "A debt-ridden young man attempts suicide, but is rescued only to find that his luck is finally turning.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRETpJfw40-pI-LDyQvSzzqrgnqa8Nnaa1KgFBo2jc32VNTKb8Elr3YSMfl&s=10",
    Ratings: [{ Source: "IMDb", Value: "6.9/10" }],
    imdbRating: "6.9",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt45",
    Title: "Welcome",
    Year: "2007",
    Rated: "UA",
    Released: "N/A",
    Runtime: "159 min",
    Genre: "Comedy, Crime",
    Director: "Anees Bazmee",
    Writer: "Anees Bazmee",
    Actors: "Akshay Kumar, Katrina Kaif, Nana Patekar",
    Plot: "Two thugs try to fix their sister's wedding.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_nLUtD9IbAmuyf2gAyuJ_IW_vjlGSvGFOJ4I8Wwmgog&s=10",
    Ratings: [{ Source: "IMDb", Value: "7.0/10" }],
    imdbRating: "7.0",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt46",
    Title: "Khatta Meetha",
    Year: "2010",
    Rated: "U",
    Released: "N/A",
    Runtime: "157 min",
    Genre: "Comedy, Drama",
    Director: "Priyadarshan",
    Writer: "Priyadarshan",
    Actors: "Akshay Kumar, Trisha Krishnan",
    Plot: "A struggling road construction contractor faces challenges.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BMjE1NjI0MTUxMF5BMl5BanBnXkFtZTcwNjg3NDE3Mw@@._V1_FMjpg_UX1000_.jpg",
    Ratings: [{ Source: "IMDb", Value: "5.8/10" }],
    imdbRating: "5.8",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt47",
    Title: "De Dana Dan",
    Year: "2009",
    Rated: "UA",
    Released: "N/A",
    Runtime: "167 min",
    Genre: "Comedy, Crime",
    Director: "Priyadarshan",
    Writer: "Suresh Krissna",
    Actors: "Akshay Kumar, Katrina Kaif",
    Plot: "Two broke friends kidnap a dog to get rich.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BMGU3MDg5M2UtY2M5OC00NDE2LWIxYjEtMmVjNzIwMjZmNDYyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    Ratings: [{ Source: "IMDb", Value: "5.8/10" }],
    imdbRating: "5.8",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt48",
    Title: "Bhool Bhulaiyaa",
    Year: "2007",
    Rated: "UA",
    Released: "N/A",
    Runtime: "159 min",
    Genre: "Comedy, Horror",
    Director: "Priyadarshan",
    Writer: "Neeraj Vora",
    Actors: "Akshay Kumar, Vidya Balan",
    Plot: "An NRI and his wife stay in an ancestral home despite ghost warnings.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BNGI1Y2UwNmQtMmE4MS00ZmVhLTg3YzgtYTg3NGUzOTI5NjdjXkEyXkFqcGc@._V1_.jpg",
    Ratings: [{ Source: "IMDb", Value: "7.4/10" }],
    imdbRating: "7.4",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt49",
    Title: "Entertainment",
    Year: "2014",
    Rated: "U",
    Released: "N/A",
    Runtime: "140 min",
    Genre: "Comedy",
    Director: "Sajid-Farhad",
    Writer: "Sajid-Farhad",
    Actors: "Akshay Kumar, Tamannaah Bhatia",
    Plot: "A man tries to inherit wealth, but discovers a dog is the heir.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BNTY4ZmQ4NmEtZmM2ZC00ZDViLWFmY2ItMjc4ZGE1YTJkNWU3XkEyXkFqcGc@._V1_.jpg",
    Ratings: [{ Source: "IMDb", Value: "4.5/10" }],
    imdbRating: "4.5",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt50",
    Title: "Dhol",
    Year: "2007",
    Rated: "UA",
    Released: "N/A",
    Runtime: "145 min",
    Genre: "Comedy, Thriller",
    Director: "Priyadarshan",
    Writer: "Priyadarshan",
    Actors: "Tusshar Kapoor, Sharman Joshi",
    Plot: "Four lazy friends try to woo their rich neighbor.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BYzk3MDk1NzEtMzI4Yy00YmVhLTg3NzUtYjhlMTJkM2VhZGEwXkEyXkFqcGc@._V1_.jpg",
    Ratings: [{ Source: "IMDb", Value: "6.4/10" }],
    imdbRating: "6.4",
    Type: "movie",
    BoxOffice: "N/A"
  },
  {
    imdbID: "tt51",
    Title: "Dhamaal",
    Year: "2007",
    Rated: "U",
    Released: "N/A",
    Runtime: "136 min",
    Genre: "Comedy, Action",
    Director: "Indra Kumar",
    Writer: "Paritosh Painter",
    Actors: "Sanjay Dutt, Riteish Deshmukh, Arshad Warsi",
    Plot: "Four lazy slackers learn about a hidden treasure.",
    Language: "Hindi",
    Country: "India",
    Awards: "N/A",
    Poster: "https://m.media-amazon.com/images/M/MV5BZWU3OTEzODgtMWY4OS00N2NkLWJlNGQtMWZhZDJmODQwN2E5XkEyXkFqcGc@._V1_.jpg",
    Ratings: [{ Source: "IMDb", Value: "7.4/10" }],
    imdbRating: "7.4",
    Type: "movie",
    BoxOffice: "N/A"
  }
];

// We directly use the INITIAL_MOVIES array as our curated local database,
// and seamlessly blend live worldwide cinema & series lookups when searching.
const getDatabase = () => {
  return INITIAL_MOVIES;
};

const LIVE_CACHE_KEY = 'cineglass_live_cache_v1';
const liveRecordMap = new Map();
const liveQueryCache = new Map();

const loadLiveCache = () => {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.localStorage.getItem(LIVE_CACHE_KEY);
    if (!raw) return;
    const items = JSON.parse(raw);
    if (Array.isArray(items)) {
      items.forEach((item) => {
        if (item?.imdbID) liveRecordMap.set(item.imdbID, item);
      });
    }
  } catch {
    // Ignore storage read failures
  }
};

loadLiveCache();

const persistLiveRecords = (records = []) => {
  records.forEach((rec) => {
    if (rec?.imdbID) liveRecordMap.set(rec.imdbID, rec);
  });

  if (typeof window === 'undefined') return;
  try {
    const all = Array.from(liveRecordMap.values()).slice(-120);
    window.localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify(all));
  } catch {
    // Ignore quota errors
  }
};

// Simulate brief latency for local queries
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const parseYearStart = (yearStr = '') => {
  const match = String(yearStr).match(/\d{4}/);
  return match ? parseInt(match[0], 10) : 0;
};

const parseRating = (ratingStr = '') => {
  const num = parseFloat(ratingStr);
  return Number.isNaN(num) ? 0 : num;
};

const stripHtml = (html = '') =>
  String(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const normalizeTitleKey = (title = '') =>
  String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

const GENRE_KEYWORDS = [
  ['Sci-Fi', /\b(sci-fi|science fiction)\b/i],
  ['Action', /\baction\b/i],
  ['Adventure', /\badventure\b/i],
  ['Animation', /\b(animated|animation|anime)\b/i],
  ['Biography', /\b(biographical|biography|biopic)\b/i],
  ['Comedy', /\bcomedy\b/i],
  ['Crime', /\b(crime|gangster|heist|detective)\b/i],
  ['Documentary', /\bdocumentary\b/i],
  ['Drama', /\bdrama\b/i],
  ['Family', /\bfamily\b/i],
  ['Fantasy', /\bfantasy\b/i],
  ['History', /\b(historical|history|period)\b/i],
  ['Horror', /\b(horror|supernatural)\b/i],
  ['Mystery', /\bmystery\b/i],
  ['Romance', /\b(romance|romantic)\b/i],
  ['Thriller', /\bthriller\b/i],
  ['Superhero', /\bsuperhero\b/i],
];

const LANGUAGE_CUES = [
  ['Hindi', /\bHindi(?:-language)?\b/i],
  ['Telugu', /\bTelugu(?:-language)?\b/i],
  ['Tamil', /\bTamil(?:-language)?\b/i],
  ['Kannada', /\bKannada(?:-language)?\b/i],
  ['Malayalam', /\bMalayalam(?:-language)?\b/i],
  ['Marathi', /\bMarathi(?:-language)?\b/i],
  ['Bengali', /\bBengali(?:-language)?\b/i],
  ['Punjabi', /\bPunjabi(?:-language)?\b/i],
  ['Japanese', /\bJapanese(?:-language)?\b/i],
  ['Korean', /\bKorean(?:-language)?\b/i],
  ['Spanish', /\bSpanish(?:-language)?\b/i],
  ['French', /\bFrench(?:-language)?\b/i],
  ['German', /\bGerman(?:-language)?\b/i],
  ['Italian', /\bItalian(?:-language)?\b/i],
  ['Mandarin', /\b(?:Mandarin|Cantonese|Chinese)(?:-language)?\b/i],
];

const COUNTRY_CUES = [
  ['India', /\bIndian\b/i],
  ['United States', /\bAmerican\b/i],
  ['United Kingdom', /\bBritish\b/i],
  ['South Korea', /\bSouth Korean\b/i],
  ['Japan', /\bJapanese\b/i],
  ['France', /\bFrench\b/i],
  ['Spain', /\bSpanish\b/i],
  ['Germany', /\bGerman\b/i],
  ['Canada', /\bCanadian\b/i],
  ['Australia', /\bAustralian\b/i],
];

const pickPosterFromMediaList = (items = []) => {
  for (const item of items) {
    const title = (item?.title || '').toLowerCase();
    if (!/\.(jpg|jpeg|png|webp)$/.test(title)) continue;
    if (
      title.includes('logo') ||
      title.includes('flag_') ||
      title.includes('commons-') ||
      title.includes('icon')
    ) {
      continue;
    }
    const rawSrc = item?.srcset?.[0]?.src;
    if (rawSrc) {
      return rawSrc.startsWith('//') ? `https:${rawSrc}` : rawSrc;
    }
  }
  return 'N/A';
};

const parseWikiExtractToMovie = (page, posterUrl) => {
  const extract = (page.extract || '').trim();
  const lead = extract.slice(0, 480);

  const cleanTitle = page.title
    .replace(/\s*\((?:\d{4}\s+)?(?:film|movie|TV series|television series|miniseries|franchise)\)\s*$/i, '')
    .trim();

  const yearMatch = lead.match(/\b(19[2-9]\d|20[0-3]\d)\b/);
  const year = yearMatch ? yearMatch[1] : 'N/A';

  const isSeries = /\b(television series|tv series|miniseries|animated series|web series|sitcom)\b/i.test(
    lead,
  );

  const dirMatch = extract.match(
    /(?:directed|created|developed)\s+by\s+((?:[A-Z]\.\s*)*[A-Z][a-zA-Z'’-]+(?:\s+(?:[A-Z]\.\s*)*[A-Z][a-zA-Z'’-]+){0,3})/,
  );
  const director = dirMatch ? dirMatch[1].trim() : 'Unknown';

  const castMatch = extract.match(/(?:stars|starring)\s+([^.;\n]{3,110})/i);
  const actors = castMatch
    ? castMatch[1]
        .replace(/\s+in\s+(?:the\s+)?(?:lead|title|titular)\s+roles?.*$/i, '')
        .replace(/\s+as\s+[^,]+/gi, '')
        .replace(/\s+and\s+/g, ', ')
        .trim()
    : 'See full credits';

  const genres = GENRE_KEYWORDS.filter(([, re]) => re.test(lead))
    .map(([name]) => name)
    .slice(0, 3);
  if (genres.length === 0) genres.push(isSeries ? 'Drama, Series' : 'Feature Film');

  const langs = LANGUAGE_CUES.filter(([, re]) => re.test(lead)).map(([name]) => name);
  const countries = COUNTRY_CUES.filter(([, re]) => re.test(lead)).map(([name]) => name);

  const sentences = extract.split(/(?<=[.!?])\s+/).filter(Boolean);
  const plot = sentences.slice(0, 3).join(' ') || extract.slice(0, 320);

  return {
    imdbID: `wiki_${page.pageid}`,
    Title: cleanTitle,
    Year: year,
    Rated: 'N/A',
    Released: year !== 'N/A' ? year : 'N/A',
    Runtime: 'N/A',
    Genre: genres.join(', '),
    Director: director,
    Writer: director !== 'Unknown' ? director : 'N/A',
    Actors: actors,
    Plot: plot,
    Language: langs.length ? langs.join(', ') : 'English',
    Country: countries.length ? countries.join(', ') : 'International',
    Awards: 'N/A',
    Poster: posterUrl || 'N/A',
    Ratings: [{ Source: 'World Cinema Index', Value: 'Archived' }],
    imdbRating: 'N/A',
    Type: isSeries ? 'series' : 'movie',
    BoxOffice: 'N/A',
    isLiveResult: true,
    wikiTitle: page.title,
  };
};

const scoreTitleRelevance = (title = '', query = '') => {
  const t = normalizeTitleKey(title);
  const q = normalizeTitleKey(query);
  if (!t || !q) return 0;
  if (t === q) return 100;
  if (t.startsWith(q)) return 75;
  if (t.includes(q)) return 50;
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 1);
  const lowerT = title.toLowerCase();
  const hits = words.filter((w) => lowerT.includes(w)).length;
  return hits * 15;
};

const fetchWikipediaFilms = async (query, signal) => {
  try {
    const searchTerm = `${query} film`;
    const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
      searchTerm,
    )}&gsrlimit=8&prop=extracts&exintro=1&explaintext=1&format=json&origin=*`;

    const res = await fetch(url, { signal });
    if (!res.ok) return [];
    const data = await res.json();
    const pages = Object.values(data?.query?.pages || {}).sort(
      (a, b) => (a.index || 99) - (b.index || 99),
    );

    const filmPages = pages
      .filter((page) => {
        const lead = (page.extract || '').slice(0, 520);
        if (!lead || /may refer to:/i.test(lead)) return false;
        return /\b(film|movie|cinema|television series|tv series|miniseries|directed by|box office|animated)\b/i.test(
          lead,
        );
      })
      .sort((a, b) => {
        const scoreDiff =
          scoreTitleRelevance(b.title.replace(/\s*\([^)]*\)$/, ''), query) -
          scoreTitleRelevance(a.title.replace(/\s*\([^)]*\)$/, ''), query);
        return scoreDiff !== 0 ? scoreDiff : (a.index || 99) - (b.index || 99);
      })
      .slice(0, 4);

    const enriched = await Promise.all(
      filmPages.map(async (page, idx) => {
        let posterUrl = 'N/A';
        // Fetch posters for top 3 matches to stay well below rate limits
        if (idx < 3) {
          try {
            const slug = encodeURIComponent(page.title.replace(/ /g, '_'));
            const mediaRes = await fetch(
              `https://en.wikipedia.org/api/rest_v1/page/media-list/${slug}`,
              { signal },
            );
            if (mediaRes.ok) {
              const mediaData = await mediaRes.json();
              posterUrl = pickPosterFromMediaList(mediaData?.items || []);
            }
          } catch {
            posterUrl = 'N/A';
          }
        }
        return parseWikiExtractToMovie(page, posterUrl);
      }),
    );

    return enriched;
  } catch {
    return [];
  }
};

const fetchTVMazeShows = async (query, signal) => {
  try {
    const res = await fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`,
      { signal },
    );
    if (!res.ok) return [];
    const items = await res.json();
    if (!Array.isArray(items)) return [];

    return items.slice(0, 6).map(({ show }) => {
      const startYear = show.premiered ? show.premiered.slice(0, 4) : '';
      const endYear = show.ended ? show.ended.slice(0, 4) : '';
      const yearLabel = startYear
        ? endYear && endYear !== startYear
          ? `${startYear}–${endYear}`
          : show.status === 'Running'
            ? `${startYear}–`
            : startYear
        : 'N/A';

      const runtimeMin = show.averageRuntime || show.runtime;
      const rating = show.rating?.average ? Number(show.rating.average).toFixed(1) : 'N/A';

      return {
        imdbID: `tvm_${show.id}`,
        Title: show.name || 'Untitled Series',
        Year: yearLabel,
        Rated: 'TV',
        Released: show.premiered || 'N/A',
        Runtime: runtimeMin ? `${runtimeMin} min` : 'N/A',
        Genre: show.genres?.length ? show.genres.join(', ') : 'Drama, Series',
        Director: show.network?.name || show.webChannel?.name || 'Television Network',
        Writer: 'N/A',
        Actors: 'Television Ensemble',
        Plot: stripHtml(show.summary) || 'Episodic television series.',
        Language: show.language || 'English',
        Country:
          show.network?.country?.name ||
          show.webChannel?.country?.name ||
          'International',
        Awards: 'N/A',
        Poster: show.image?.original || show.image?.medium || 'N/A',
        Ratings:
          rating !== 'N/A'
            ? [{ Source: 'TVMaze Index', Value: `${rating}/10` }]
            : [],
        imdbRating: rating,
        Type: 'series',
        BoxOffice: 'N/A',
        isLiveResult: true,
      };
    });
  } catch {
    return [];
  }
};

const inFlightLiveQueries = new Map();

const searchLiveCatalog = async (query, type = 'all') => {
  const trimmed = (query || '').trim();
  if (trimmed.length < 2) return [];

  const cacheKey = `${trimmed.toLowerCase()}__${type}`;
  if (liveQueryCache.has(cacheKey)) {
    return liveQueryCache.get(cacheKey);
  }
  if (inFlightLiveQueries.has(cacheKey)) {
    return inFlightLiveQueries.get(cacheKey);
  }

  const runPromise = (async () => {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 5500) : null;

    try {
      const tasks = [fetchWikipediaFilms(trimmed, controller?.signal)];
      if (type !== 'movie') {
        tasks.push(fetchTVMazeShows(trimmed, controller?.signal));
      }

      const [wikiResults = [], tvResults = []] = await Promise.all(tasks);
      const combined = [...wikiResults, ...tvResults].sort((a, b) => {
        const relDiff =
          scoreTitleRelevance(b.Title, trimmed) - scoreTitleRelevance(a.Title, trimmed);
        if (relDiff !== 0) return relDiff;
        const aHasPoster = a.Poster && a.Poster !== 'N/A' ? 1 : 0;
        const bHasPoster = b.Poster && b.Poster !== 'N/A' ? 1 : 0;
        return bHasPoster - aHasPoster;
      });
      persistLiveRecords(combined);
      liveQueryCache.set(cacheKey, combined);
      return combined;
    } catch {
      return [];
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      inFlightLiveQueries.delete(cacheKey);
    }
  })();

  inFlightLiveQueries.set(cacheKey, runPromise);
  return runPromise;
};

export const searchLiveSuggestions = async (query = '', limit = 5) => {
  const trimmed = (query || '').trim();
  if (trimmed.length < 2) return [];
  const live = await searchLiveCatalog(trimmed, 'all');
  return live.slice(0, limit);
};

const CURATED_COLLECTIONS = [
  {
    id: 'auteur-scale',
    kicker: 'Programme 01',
    title: 'Architects of Time & Scale',
    subtitle: 'Nolan, Villeneuve & Reeves',
    description:
      'Large-format theatrical cinema driven by structural ambition, practical craft, and obsessive sound design.',
    ids: ['tt4', 'tt6', 'tt10', 'tt5', 'tt8'],
  },
  {
    id: 'bombay-farce',
    kicker: 'Programme 02',
    title: 'Bombay Ensemble Comedies',
    subtitle: 'Priyadarshan, Neeraj Vora & Hirani',
    description:
      'Tightly wound farce, mistaken identities, and quotable ensemble timing from 2000s Hindi cinema.',
    ids: ['tt7', 'tt43', 'tt48', 'tt44', 'tt42', 'tt45', 'tt47', 'tt50', 'tt51'],
  },
  {
    id: 'pan-indian-action',
    kicker: 'Programme 03',
    title: 'High-Voltage Indian Action',
    subtitle: 'Atlee, Prashanth Neel & Sukumar',
    description:
      'Mythic staging, operatic scores, and theatrical crowd-pleasers spanning Hindi, Telugu, and Kannada cinema.',
    ids: ['tt1', 'tt2', 'tt9', 'tt17', 'tt18', 'tt19', 'tt20', 'tt25', 'tt27'],
  },
  {
    id: 'series-animation',
    kicker: 'Programme 04',
    title: 'Cult Series & Animation',
    subtitle: 'Episodic Thrillers & Anime',
    description:
      'Serialized tension and iconic animated storytelling across Japanese, Spanish, and American television.',
    ids: ['tt34', 'tt35', 'tt37', 'tt36', 'tt38', 'tt39', 'tt40', 'tt41'],
  },
];

const matchesEra = (yearStr, era) => {
  if (!era || era === 'all') return true;
  const year = parseYearStart(yearStr);
  if (!year) return false;
  if (era === '2020s') return year >= 2020;
  if (era === '2010s') return year >= 2010 && year < 2020;
  if (era === '2000s') return year >= 2000 && year < 2010;
  if (era === 'classic') return year < 2000;
  return true;
};

const matchesFacetFilters = (movie, { category, type, language, era, minRating }) => {
  let matchesCategory = true;
  if (category !== 'All') {
    if (category === 'Bollywood') {
      matchesCategory =
        movie.Language.includes('Hindi') || movie.Country.includes('India');
    } else if (category === 'Hollywood') {
      matchesCategory =
        movie.Language.includes('English') &&
        (movie.Country.includes('United States') || movie.Country.includes('USA'));
    } else {
      matchesCategory = movie.Genre.toLowerCase().includes(category.toLowerCase());
    }
  }

  const matchesType = type === 'all' || movie.Type === type;
  const matchesLanguage =
    !language ||
    language === 'all' ||
    movie.Language.toLowerCase().includes(language.toLowerCase());
  const matchesYearEra = matchesEra(movie.Year, era);
  const matchesMinRating = !minRating || parseRating(movie.imdbRating) >= Number(minRating);

  return (
    matchesCategory &&
    matchesType &&
    matchesLanguage &&
    matchesYearEra &&
    matchesMinRating
  );
};

export const searchMovies = async (
  query = '',
  page = 1,
  category = 'All',
  {
    sortBy = 'featured',
    type = 'all',
    language = 'all',
    era = 'all',
    minRating = 0,
    collection = '',
  } = {},
) => {
  const moviesDB = getDatabase();
  const lowerQuery = (query || '').toLowerCase().trim();
  const activeCollection = collection
    ? CURATED_COLLECTIONS.find((c) => c.id === collection)
    : null;

  const localResults = moviesDB.filter((movie) => {
    if (activeCollection && !activeCollection.ids.includes(movie.imdbID)) {
      return false;
    }

    let matchesQuery = true;
    if (lowerQuery) {
      matchesQuery =
        movie.Title.toLowerCase().includes(lowerQuery) ||
        movie.Genre.toLowerCase().includes(lowerQuery) ||
        movie.Actors.toLowerCase().includes(lowerQuery) ||
        movie.Director.toLowerCase().includes(lowerQuery) ||
        movie.Language.toLowerCase().includes(lowerQuery) ||
        movie.Year.toLowerCase().includes(lowerQuery);
    }

    return (
      matchesQuery &&
      matchesFacetFilters(movie, { category, type, language, era, minRating })
    );
  });

  let combinedResults = [...localResults];
  let hasLiveMatches = false;

  if (lowerQuery.length >= 2 && !activeCollection) {
    const liveRaw = await searchLiveCatalog(query, type);
    const localKeys = new Set(
      localResults.map((m) => `${normalizeTitleKey(m.Title)}_${parseYearStart(m.Year)}`),
    );
    const localTitleKeys = new Set(localResults.map((m) => normalizeTitleKey(m.Title)));

    const filteredLive = liveRaw.filter((item) => {
      if (!matchesFacetFilters(item, { category, type, language, era, minRating })) {
        return false;
      }
      const keyWithYear = `${normalizeTitleKey(item.Title)}_${parseYearStart(item.Year)}`;
      const titleKey = normalizeTitleKey(item.Title);
      if (localKeys.has(keyWithYear) || localTitleKeys.has(titleKey)) {
        return false;
      }
      localTitleKeys.add(titleKey);
      return true;
    });

    if (filteredLive.length > 0) {
      hasLiveMatches = true;
      combinedResults = [...localResults, ...filteredLive];
    }
  } else {
    await sleep(160);
  }

  const sortedResults = [...combinedResults];
  if (sortBy === 'rating') {
    sortedResults.sort((a, b) => parseRating(b.imdbRating) - parseRating(a.imdbRating));
  } else if (sortBy === 'newest') {
    sortedResults.sort((a, b) => parseYearStart(b.Year) - parseYearStart(a.Year));
  } else if (sortBy === 'title') {
    sortedResults.sort((a, b) => a.Title.localeCompare(b.Title));
  }

  const ITEMS_PER_PAGE = 10;
  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const paginatedResults = sortedResults.slice(start, end);

  if (paginatedResults.length > 0) {
    return {
      Response: 'True',
      Search: paginatedResults,
      totalResults: sortedResults.length.toString(),
      hasLiveMatches,
    };
  }

  return {
    Response: 'False',
    Error: 'No titles matched your current filters.',
  };
};

export const getInstantSuggestions = (query = '', limit = 5) => {
  const clean = (query || '').trim().toLowerCase();
  if (!clean) return [];
  const moviesDB = getDatabase();

  return moviesDB
    .map((movie) => {
      const title = movie.Title.toLowerCase();
      let score = 0;
      if (title.startsWith(clean)) score = 4;
      else if (title.includes(clean)) score = 3;
      else if (movie.Director.toLowerCase().includes(clean)) score = 2;
      else if (
        movie.Actors.toLowerCase().includes(clean) ||
        movie.Genre.toLowerCase().includes(clean) ||
        movie.Language.toLowerCase().includes(clean)
      ) {
        score = 1;
      }
      return { movie, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || parseRating(b.movie.imdbRating) - parseRating(a.movie.imdbRating))
    .slice(0, limit)
    .map((entry) => entry.movie);
};

export const getCuratedCollections = () => {
  const moviesDB = getDatabase();
  return CURATED_COLLECTIONS.map((col) => {
    const items = col.ids
      .map((id) => moviesDB.find((m) => m.imdbID === id))
      .filter(Boolean);
    const totalRating = items.reduce((sum, item) => sum + parseRating(item.imdbRating), 0);
    const avgRating = items.length ? (totalRating / items.length).toFixed(1) : '0.0';
    return {
      ...col,
      count: items.length,
      avgRating,
      previewMovies: items.slice(0, 3),
    };
  });
};

export const getAllLanguages = () => {
  const moviesDB = getDatabase();
  const counts = new Map();
  moviesDB.forEach((m) => {
    (m.Language || '').split(',').forEach((lang) => {
      const clean = lang.trim();
      if (clean) counts.set(clean, (counts.get(clean) || 0) + 1);
    });
  });

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, count]) => ({ name, count }));
};

export const getMovieDetails = async (imdbId) => {
  if (!imdbId) return null;

  await sleep(160);

  const moviesDB = getDatabase();
  let movie = moviesDB.find((m) => m.imdbID === imdbId);

  if (!movie && liveRecordMap.has(imdbId)) {
    movie = liveRecordMap.get(imdbId);
  }

  // Fallback recovery if user opens a bookmarked live wiki_/tvm_ URL directly
  if (!movie && imdbId.startsWith('tvm_')) {
    try {
      const showId = imdbId.replace('tvm_', '');
      const res = await fetch(`https://api.tvmaze.com/shows/${encodeURIComponent(showId)}`);
      if (res.ok) {
        const show = await res.json();
        const startYear = show.premiered ? show.premiered.slice(0, 4) : 'N/A';
        const rating = show.rating?.average ? Number(show.rating.average).toFixed(1) : 'N/A';
        movie = {
          imdbID: `tvm_${show.id}`,
          Title: show.name,
          Year: startYear,
          Rated: 'TV',
          Released: show.premiered || 'N/A',
          Runtime: show.averageRuntime || show.runtime ? `${show.averageRuntime || show.runtime} min` : 'N/A',
          Genre: show.genres?.length ? show.genres.join(', ') : 'Drama, Series',
          Director: show.network?.name || show.webChannel?.name || 'Television Network',
          Writer: 'N/A',
          Actors: 'Television Ensemble',
          Plot: stripHtml(show.summary) || 'Episodic television series.',
          Language: show.language || 'English',
          Country: show.network?.country?.name || 'International',
          Awards: 'N/A',
          Poster: show.image?.original || show.image?.medium || 'N/A',
          Ratings: rating !== 'N/A' ? [{ Source: 'TVMaze Index', Value: `${rating}/10` }] : [],
          imdbRating: rating,
          Type: 'series',
          BoxOffice: 'N/A',
          isLiveResult: true,
        };
        persistLiveRecords([movie]);
      }
    } catch {
      // Fall through to not found
    }
  }

  if (!movie && imdbId.startsWith('wiki_')) {
    try {
      const pageId = imdbId.replace('wiki_', '');
      const res = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&pageids=${encodeURIComponent(
          pageId,
        )}&prop=extracts&exintro=1&explaintext=1&format=json&origin=*`,
      );
      if (res.ok) {
        const data = await res.json();
        const page = data?.query?.pages?.[pageId];
        if (page && page.title) {
          let posterUrl = 'N/A';
          try {
            const slug = encodeURIComponent(page.title.replace(/ /g, '_'));
            const mediaRes = await fetch(
              `https://en.wikipedia.org/api/rest_v1/page/media-list/${slug}`,
            );
            if (mediaRes.ok) {
              const mediaData = await mediaRes.json();
              posterUrl = pickPosterFromMediaList(mediaData?.items || []);
            }
          } catch {
            posterUrl = 'N/A';
          }
          movie = parseWikiExtractToMovie(page, posterUrl);
          persistLiveRecords([movie]);
        }
      }
    } catch {
      // Fall through to not found
    }
  }

  if (movie) {
    return {
      Response: 'True',
      ...movie,
    };
  }

  return {
    Response: 'False',
    Error: 'Movie not found.',
  };
};

export const getRandomMovieId = () => {
  const moviesDB = getDatabase();
  const randomIndex = Math.floor(Math.random() * moviesDB.length);
  return moviesDB[randomIndex].imdbID;
};

export const getSpotlightMovies = () => {
  const spotlightIds = ['tt4', 'tt6', 'tt10', 'tt3', 'tt7', 'tt5'];
  const moviesDB = getDatabase();
  return spotlightIds
    .map((id) => moviesDB.find((m) => m.imdbID === id))
    .filter(Boolean);
};

export const getRelatedMovies = (movie, limit = 4) => {
  if (!movie) return [];
  const moviesDB = getDatabase();
  const genres = (movie.Genre || '')
    .split(',')
    .map((g) => g.trim().toLowerCase())
    .filter(Boolean);

  return moviesDB
    .filter((candidate) => candidate.imdbID !== movie.imdbID)
    .map((candidate) => {
      const candidateGenres = (candidate.Genre || '')
        .split(',')
        .map((g) => g.trim().toLowerCase());
      const sharedGenres = genres.filter((g) => candidateGenres.includes(g)).length;
      const sameDirector =
        movie.Director &&
        movie.Director !== 'Unknown' &&
        candidate.Director === movie.Director
          ? 2
          : 0;
      const sameLanguage = candidate.Language === movie.Language ? 1 : 0;
      const score = sharedGenres * 2 + sameDirector + sameLanguage;
      return { candidate, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.candidate);
};

export const getCatalogStats = () => {
  const moviesDB = getDatabase();
  const languages = new Set();
  const years = [];
  let ratingSum = 0;
  let ratedCount = 0;

  moviesDB.forEach((m) => {
    (m.Language || '').split(',').forEach((lang) => {
      const clean = lang.trim();
      if (clean) languages.add(clean);
    });
    const yr = parseYearStart(m.Year);
    if (yr) years.push(yr);
    const r = parseRating(m.imdbRating);
    if (r > 0) {
      ratingSum += r;
      ratedCount += 1;
    }
  });

  const sortedByRating = [...moviesDB].sort(
    (a, b) => parseRating(b.imdbRating) - parseRating(a.imdbRating),
  );

  return {
    totalTitles: moviesDB.length,
    seriesCount: moviesDB.filter((m) => m.Type === 'series').length,
    movieCount: moviesDB.filter((m) => m.Type === 'movie').length,
    languageCount: languages.size,
    avgRating: ratedCount ? (ratingSum / ratedCount).toFixed(1) : '0.0',
    minYear: years.length ? Math.min(...years) : 1992,
    maxYear: years.length ? Math.max(...years) : 2026,
    topRatedTitle: sortedByRating[0] || null,
  };
};
