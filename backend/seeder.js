const mongoose = require('mongoose');

// 1. MOVIE SCHEMA (මෙතනම Schema එක ලිව්වා වෙනම import කරන්න ඕන නැති වෙන්න)
const MovieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  posterUrl: { type: String, required: true },
  genre: [{ type: String }],
  releaseYear: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  language: { type: String, default: 'English' },
  quality: { type: String, default: 'WEB-DL' },
  cast: [{ type: String }],
  releaseDate: { type: String },
  streamingUrl: { type: String },
  downloadUrl: { type: String }
}, { timestamps: true });

const Movie = mongoose.models.Movie || mongoose.model('Movie', MovieSchema);

// 2. YOUR MONGODB ATLAS CONNECTION STRING
// ⚠️ මෙතන තියෙන URL එක වෙනුවට ඔයාගේ සැබෑ MongoDB Atlas connection string එක දාන්න!
const MONGO_URI = "mongodb+srv://admin:OshanMovie123@cluster0.qaxxtcs.mongodb.net/?appName=Cluster0";

// 3. 50 PREMIUM MOVIES DATA ARRAY
const moviesData = [
  { title: "Interstellar", description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500", genre: ["Sci-Fi", "Adventure"], releaseYear: 2014, rating: 8.6, language: "English", quality: "BluRay" },
  { title: "Inception", description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.", posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500", genre: ["Action", "Sci-Fi", "Thriller"], releaseYear: 2010, rating: 8.8, language: "English", quality: "WEB-DL" },
  { title: "The Dark Knight", description: "When the menace known as the Joker wreaks havoc and chaos on Gotham, Batman must accept one of the greatest psychological tests.", posterUrl: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500", genre: ["Action", "Crime", "Drama"], releaseYear: 2008, rating: 9.0, language: "English", quality: "BluRay" },
  { title: "Avatar: The Way of Water", description: "Jake Sully lives with his newfound family formed on the extraterrestrial moon of Pandora. Once a familiar threat returns, Jake must work with Neytiri.", posterUrl: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=500", genre: ["Action", "Adventure", "Fantasy"], releaseYear: 2022, rating: 7.6, language: "English", quality: "WEB-DL" },
  { title: "Spider-Man: Into the Spider-Verse", description: "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions.", posterUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500", genre: ["Animation", "Action"], releaseYear: 2018, rating: 8.4, language: "English", quality: "BluRay" },
  { title: "Joker", description: "A mentally troubled comedian is isolated by society, leading to the birth of an infamous criminal mastermind.", posterUrl: "https://images.unsplash.com/photo-1601513525393-039382c7381d?w=500", genre: ["Crime", "Drama"], releaseYear: 2019, rating: 8.4, language: "English", quality: "WEB-DL" },
  { title: "Parasite", description: "Greed and class discrimination threaten the relationship between the wealthy Park family and the destitute Kim clan.", posterUrl: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500", genre: ["Drama", "Thriller"], releaseYear: 2019, rating: 8.5, language: "English", quality: "BluRay" },
  { title: "Dune: Part Two", description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.", posterUrl: "https://images.unsplash.com/photo-1547483238-2cbf88bd2422?w=500", genre: ["Action", "Adventure", "Sci-Fi"], releaseYear: 2024, rating: 8.6, language: "English", quality: "WEB-DL" },
  { title: "Gladiator", description: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.", posterUrl: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=500", genre: ["Action", "Drama"], releaseYear: 2000, rating: 8.5, language: "English", quality: "BluRay" },
  { title: "The Matrix", description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.", posterUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500", genre: ["Action", "Sci-Fi"], releaseYear: 1999, rating: 8.7, language: "English", quality: "BluRay" },
  { title: "John Wick: Chapter 4", description: "John Wick uncovers a path to defeating The High Table.", posterUrl: "https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?w=500", genre: ["Action", "Thriller"], releaseYear: 2023, rating: 7.7, language: "English", quality: "WEB-DL" },
  { title: "Oppenheimer", description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.", posterUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500", genre: ["Biography", "Drama"], releaseYear: 2023, rating: 8.4, language: "English", quality: "BluRay" },
  { title: "Everything Everywhere All at Once", description: "A middle-aged Chinese immigrant is swept up into an insane adventure across multiple universes.", posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500", genre: ["Action", "Comedy"], releaseYear: 2022, rating: 7.8, language: "English", quality: "WEB-DL" },
  { title: "The Shawshank Redemption", description: "Over the course of several years, two convicts form a friendship and find redemption.", posterUrl: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=500", genre: ["Drama"], releaseYear: 1994, rating: 9.3, language: "English", quality: "BluRay" },
  { title: "Pulp Fiction", description: "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence.", posterUrl: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500", genre: ["Crime", "Drama"], releaseYear: 1994, rating: 8.9, language: "English", quality: "BluRay" },
  { title: "Fight Club", description: "An insomniac office worker and a devil-may-care soap maker form an underground fight club.", posterUrl: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=500", genre: ["Drama"], releaseYear: 1999, rating: 8.8, language: "English", quality: "BluRay" },
  { title: "Forrest Gump", description: "The history of the United States unfolds from the perspective of an Alabama man with an IQ of 75.", posterUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500", genre: ["Drama", "Romance"], releaseYear: 1994, rating: 8.8, language: "English", quality: "BluRay" },
  { title: "Spirited Away", description: "A young girl wanders into a world ruled by gods, witches, and spirits, where humans are changed into beasts.", posterUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500", genre: ["Animation", "Fantasy"], releaseYear: 2001, rating: 8.6, language: "English", quality: "WEB-DL" },
  { title: "Your Name", description: "Two strangers find themselves linked in a bizarre way after discovering they are swapping bodies.", posterUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500", genre: ["Animation", "Drama"], releaseYear: 2016, rating: 8.4, language: "English", quality: "BluRay" },
  { title: "The Lion King", description: "Lion prince Simba and his father are targeted by his bitter uncle who wants to rule the plains.", posterUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500", genre: ["Animation", "Drama"], releaseYear: 1994, rating: 8.5, language: "English", quality: "BluRay" },
  { title: "Whiplash", description: "A promising young drummer enrolls at a cut-throat music conservatory where his dreams are pushed to the limit.", posterUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500", genre: ["Drama", "Music"], releaseYear: 2014, rating: 8.5, language: "English", quality: "WEB-DL" },
  { title: "Se7en", description: "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motifs.", posterUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500", genre: ["Crime", "Mystery"], releaseYear: 1995, rating: 8.6, language: "English", quality: "BluRay" },
  { title: "The Avengers", description: "Earth's mightiest heroes must come together and learn to fight as a team to stop the mischievous Loki.", posterUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500", genre: ["Action", "Sci-Fi"], releaseYear: 2012, rating: 8.0, language: "English", quality: "BluRay" },
  { title: "Top Gun: Maverick", description: "After thirty years, Maverick is still pushing the envelope as a top naval aviator training a new squad.", posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500", genre: ["Action", "Drama"], releaseYear: 2022, rating: 8.3, language: "English", quality: "WEB-DL" },
  { title: "Blade Runner 2049", description: "A young blade runner's discovery of a long-buried secret leads him to track down former blade runner Rick Deckard.", posterUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500", genre: ["Action", "Sci-Fi"], releaseYear: 2017, rating: 8.0, language: "English", quality: "BluRay" },
  { title: "The Prestige", description: "After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion.", posterUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500", genre: ["Drama", "Mystery"], releaseYear: 2006, rating: 8.5, language: "English", quality: "BluRay" },
  { title: "Gladiator II", description: "Years after witnessing the death of Maximus, Lucius is forced to enter the Colosseum to fight corrupt emperors.", posterUrl: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=500", genre: ["Action", "Adventure"], releaseYear: 2024, rating: 6.9, language: "English", quality: "WEB-DL" },
  { title: "Dangal", description: "Biographical sports drama about Mahavir Singh Phogat who taught wrestling to his daughters against societal norms.", posterUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500", genre: ["Biography", "Drama"], releaseYear: 2016, rating: 8.3, language: "Hindi", quality: "BluRay" },
  { title: "3 Idiots", description: "Two friends are searching for their long lost companion while remembering their college days under intense pressure.", posterUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500", genre: ["Comedy", "Drama"], releaseYear: 2009, rating: 8.4, language: "Hindi", quality: "BluRay" },
  { title: "Sholay", description: "After his family is murdered by a notorious bandit, a former police officer hires two petty thieves to capture him.", posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500", genre: ["Action", "Adventure"], releaseYear: 1975, rating: 8.1, language: "Hindi", quality: "HDTV" },
  { title: "K.G.F: Chapter 2", description: "In the blood-soaked Kolar Gold Fields, Rocky's name strikes fear into his foes while dealing with the government.", posterUrl: "https://images.unsplash.com/photo-1601513525393-039382c7381d?w=500", genre: ["Action", "Crime"], releaseYear: 2022, rating: 8.3, language: "Tamil", quality: "WEB-DL" },
  { title: "Vikram", description: "A high-octane action thriller tracking a special black-ops squad handling an international drug cartel operation.", posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500", genre: ["Action", "Thriller"], releaseYear: 2022, rating: 8.3, language: "Tamil", quality: "WEB-DL" },
  { title: "Baahubali: The Conclusion", description: "Shiva, the son of Bahubali, learns about his heritage and seeks answers to claim his rightful throne.", posterUrl: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=500", genre: ["Action", "Drama"], releaseYear: 2017, rating: 8.2, language: "Tamil", quality: "BluRay" },
  { title: "Jai Bhim", description: "A brave activist-lawyer fights for justice for a poor tribal man falsely accused of theft by corrupt authorities.", posterUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500", genre: ["Crime", "Drama"], releaseYear: 2021, rating: 8.8, language: "Tamil", quality: "WEB-DL" },
  { title: "Gajaman", description: "Sri Lankan 3D animated comedy movie based on Camillus Perera's most famous newspaper cartoon characters.", posterUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500", genre: ["Animation", "Comedy"], releaseYear: 2023, rating: 7.2, language: "Sinhala", quality: "WEB-DL" },
  { title: "Machan", description: "A group of slum dwellers trick their way into a European handball tournament pretending to be the national team.", posterUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=500", genre: ["Comedy", "Sports"], releaseYear: 2008, rating: 8.1, language: "Sinhala", quality: "BluRay" },
  { title: "The Departed", description: "An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang.", posterUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500", genre: ["Crime", "Thriller"], releaseYear: 2006, rating: 8.5, language: "English", quality: "BluRay" },
  { title: "The Wolf of Wall Street", description: "Based on the true story of Jordan Belfort, from his rise to a wealthy stockbroker living a life of absolute fraud.", posterUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=500", genre: ["Biography", "Crime"], releaseYear: 2013, rating: 8.2, language: "English", quality: "WEB-DL" },
  { title: "Mad Max: Fury Road", description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland.", posterUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500", genre: ["Action", "Sci-Fi"], releaseYear: 2015, rating: 8.1, language: "English", quality: "BluRay" },
  { title: "Arrival", description: "A linguist works with the military to communicate with alien-crafts that have landed across the globe.", posterUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500", genre: ["Drama", "Mystery"], releaseYear: 2016, rating: 7.9, language: "English", quality: "WEB-DL" },
  { title: "Prisoners", description: "When Keller Dover's daughter and her friend go missing, he takes matters into his own hands against a suspect.", posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500", genre: ["Crime", "Drama"], releaseYear: 2013, rating: 8.1, language: "English", quality: "BluRay" },
  { title: "Get Out", description: "A young African-American visits his white girlfriend's parents for the weekend and uncovers disturbing secrets.", posterUrl: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500", genre: ["Horror", "Thriller"], releaseYear: 2017, rating: 7.8, language: "English", quality: "WEB-DL" },
  { title: "Logan", description: "In a future where mutants are nearly extinct, an elderly weary Logan cares for an ailing Professor X.", posterUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500", genre: ["Action", "Drama"], releaseYear: 2017, rating: 8.1, language: "English", quality: "BluRay" },
  { title: "A Quiet Place", description: "A family must live in absolute silence to avoid mysterious blind creatures that hunt entirely by sound.", posterUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500", genre: ["Horror", "Sci-Fi"], releaseYear: 2018, rating: 7.5, language: "English", quality: "WEB-DL" },
  { title: "Coco", description: "Aspiring musician Miguel enters the mystical Land of the Dead to find his great-great-grandfather.", posterUrl: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500", genre: ["Animation", "Family"], releaseYear: 2017, rating: 8.4, language: "English", quality: "BluRay" },
  { title: "Zootopia", description: "In a city of anthropomorphic animals, a rookie bunny cop and a cynical con artist fox must work together.", posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500", genre: ["Animation", "Comedy"], releaseYear: 2016, rating: 8.0, language: "English", quality: "WEB-DL" },
  { title: "The Grand Budapest Hotel", description: "A writer relates his adventures at a renowned European resort between the first and second World Wars.", posterUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500", genre: ["Comedy", "Drama"], releaseYear: 2014, rating: 8.1, language: "English", quality: "BluRay" },
  { title: "The Irishman", description: "An old hitman recalls his possible involvement in the mysterious slaying of his friend Jimmy Hoffa.", posterUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500", genre: ["Biography", "Crime"], releaseYear: 2019, rating: 7.8, language: "English", quality: "BluRay" },
  { title: "The Batman", description: "Batman ventures into Gotham City's dark underworld when a sadistic killer leaves behind cryptic clues.", posterUrl: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500", genre: ["Action", "Crime"], releaseYear: 2022, rating: 7.8, language: "English", quality: "BluRay" },
  { title: "Aloko Udapadi", description: "An epic film on the leading of the scriptural record of Gautama Buddha's teachings in ancient Sri Lanka.", posterUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500", genre: ["Drama", "History"], releaseYear: 2017, rating: 7.8, language: "Sinhala", quality: "BluRay" }
];

// 4. BULK INSERT FUNCTION
const seedDatabase = async () => {
  try {
    console.log("⏳ Clearing existing database content...");
    await Movie.deleteMany({}); // පරණ දත්ත ඔක්කොම මකලා clean කරනවා

    console.log("⏳ Enriched 50 premium movies with cast, release date, download link and trailer stream...");
    
    const enrichedMovies = moviesData.map((movie, index) => {
      // realistic casts for top movies, dummy for others
      let cast = ["John Doe", "Jane Smith", "Bob Johnson"];
      if (movie.title === "Interstellar") cast = ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"];
      else if (movie.title === "Inception") cast = ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"];
      else if (movie.title === "The Dark Knight") cast = ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Maggie Gyllenhaal"];
      else if (movie.title === "Avatar: The Way of Water") cast = ["Sam Worthington", "Zoe Saldana", "Sigourney Weaver", "Kate Winslet"];
      else if (movie.title === "Joker") cast = ["Joaquin Phoenix", "Robert De Niro", "Zazie Beetz"];
      else if (movie.title === "Oppenheimer") cast = ["Cillian Murphy", "Emily Blunt", "Matt Damon", "Robert Downey Jr."];
      else if (movie.title === "Gladiator") cast = ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen"];
      else if (movie.title === "The Matrix") cast = ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"];
      else if (movie.title === "Machan") cast = ["Dharmapriya Dias", "Gihan de Chickera", "Namal Jayasinghe"];

      // Setup Youtube Embed URLs for first 15 movies, leave others undefined to simulate streaming availability
      let streamingUrl = undefined;
      if (index % 3 !== 2) {
        // assign embeddable trailers
        if (movie.title === "Interstellar") streamingUrl = "https://www.youtube.com/embed/zSWdZVtXT7E";
        else if (movie.title === "Inception") streamingUrl = "https://www.youtube.com/embed/YoHD9XEInc0";
        else if (movie.title === "The Dark Knight") streamingUrl = "https://www.youtube.com/embed/EXeTwQWrcwY";
        else if (movie.title === "Oppenheimer") streamingUrl = "https://www.youtube.com/embed/uYPbbksJxIg";
        else if (movie.title === "Dune: Part Two") streamingUrl = "https://www.youtube.com/embed/Way9Dexny3w";
        else streamingUrl = "https://www.youtube.com/embed/dQw4w9WgXcQ"; // Rickroll for placeholder video
      }

      return {
        ...movie,
        cast,
        releaseDate: `${movie.releaseYear}-11-07`,
        streamingUrl,
        downloadUrl: `https://archive.org/download/mock-movie-download/${movie.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}.mp4`
      };
    });

    console.log("⏳ Inserting movies...");
    await Movie.insertMany(enrichedMovies);

    console.log("🔥 Successfully Seeded 50 Premium Movies directly to MongoDB Atlas! 🎉");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding Error:", error);
    process.exit(1);
  }
};

// 5. RUN CONNECTION
mongoose.connect(MONGO_URI)
  .then(() => seedDatabase())
  .catch(err => console.error("❌ Connection failed:", err));