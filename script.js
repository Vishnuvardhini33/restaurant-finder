let restaurants = [
  {
    id: 1,
    name: "Sri Venkateswara Biryani",
    rating: 4.5,
    ambience: "Family Friendly",
    speciality: "Hyderabadi Biryani",
    location: "Guntur Main Road, Guntur, India",
    status: "Open",
    category: "Biryani",
    image: "images/biryani.jpg",
    menu: [
      {dish:"Chicken Biryani", price:"₹250"},
      {dish:"Mutton Biryani", price:"₹300"},
      {dish:"Veg Biryani", price:"₹180"}
    ]
  },
  {
    id: 2,
    name: "Cafe Coffee Day",
    rating: 4.2,
    ambience: "Cozy",
    speciality: "Coffee & Snacks",
    location: "Arundelpet, Guntur, India",
    status: "Open",
    category: "Coffee & Snacks",
    image: "images/coffee.jpg",
    menu: [
      {dish:"Cappuccino", price:"₹120"},
      {dish:"Latte", price:"₹130"},
      {dish:"Brownie", price:"₹90"}
    ]
  },
  {
    id: 3,
    name: "Hotel Green Park",
    rating: 4.0,
    ambience: "Casual",
    speciality: "Indian & Chinese Cuisine",
    location: "Brodipet, Guntur, India",
    status: "Open",
    category: "Indian",
    image: "images/greenpark.jpg",
    menu: [
      {dish:"Paneer Butter Masala", price:"₹220"},
      {dish:"Chicken Curry", price:"₹250"},
      {dish:"Veg Fried Rice", price:"₹180"}
    ]
  },
  {
    id: 4,
    name: "The Sweet House",
    rating: 4.3,
    ambience: "Casual",
    speciality: "Desserts & Snacks",
    location: "Guntur Bus Stand, Guntur, India",
    status: "Open",
    category: "Desserts",
    image: "images/sweets.jpg",
    menu: [
      {dish:"Chocolate Cake", price:"₹150"},
      {dish:"Gulab Jamun", price:"₹50"},
      {dish:"Ice Cream", price:"₹100"}
    ]
  },
  {
    id: 5,
    name: "Burger Hub",
    rating: 4.2,
    ambience: "Casual",
    speciality: "Burgers & Fries",
    location: "Mangalagiri, Guntur, India",
    status: "Open",
    category: "Fast Food",
    image: "images/burger.jpg",
    menu: [
      {dish:"Cheese Burger", price:"₹120"},
      {dish:"Veg Burger", price:"₹100"},
      {dish:"French Fries", price:"₹80"}
    ]
  },
  {
    id: 6,
    name: "Pizza Planet",
    rating: 4.1,
    ambience: "Casual",
    speciality: "Pizza & Pasta",
    location: "Nagarjuna Circle, Guntur, India",
    status: "Open",
    category: "Fast Food",
    image: "images/pizza.jpg",
    menu: [
      {dish:"Margherita Pizza", price:"₹250"},
      {dish:"Pepperoni Pizza", price:"₹300"},
      {dish:"Veg Pasta", price:"₹180"}
    ]
  },
  {
    id: 7,
    name: "Sizzling China",
    rating: 4.3,
    ambience: "Luxury",
    speciality: "Chinese Cuisine",
    location: "Tadepalli, Guntur, India",
    status: "Open",
    category: "Chinese",
    image: "images/chinese.jpg",
    menu: [
      {dish:"Chilli Chicken", price:"₹250"},
      {dish:"Manchurian Veg", price:"₹180"},
      {dish:"Hakka Noodles", price:"₹200"}
    ]
  },
  {
    id: 8,
    name: "Dragon Wok",
    rating: 4.0,
    ambience: "Family Friendly",
    speciality: "Authentic Chinese",
    location: "Bhimavaram, Guntur, India",
    status: "Open",
    category: "Chinese",
    image: "images/dragonwok.jpg",
    menu: [
      {dish:"Sweet & Sour Chicken", price:"₹260"},
      {dish:"Veg Spring Rolls", price:"₹150"},
      {dish:"Fried Rice", price:"₹180"}
    ]
  }
];

let restaurantList = document.getElementById("restaurantList");
let currentCategory = "All";

function displayRestaurants(data){
  restaurantList.innerHTML = "";
  data.forEach(rest => {
    restaurantList.innerHTML += `
      <div class="card">
        <div class="image-container">
          <img src="${rest.image}" alt="${rest.name}">
        </div>
        <h3>${rest.name}</h3>
        <p><b>Status:</b> ${rest.status}</p>
        ${rest.status==="Open"?`<p><b>Rating:</b> ⭐ ${rest.rating}</p>`:``}
        <p><b>Location:</b> ${rest.location}</p>
        ${rest.status==="Open"?`<a href="restaurant.html?id=${rest.id}">View Details</a>`:``}
      </div>
    `;
  });
}

function filterCategory(cat){
  currentCategory = cat;
  searchRestaurant();
}

function searchRestaurant(){
  let searchValue = document.getElementById("searchInput").value.toLowerCase();
  let filtered = restaurants.filter(r => {
    let categoryMatch = currentCategory==="All" || r.category===currentCategory;
    let searchMatch = r.name.toLowerCase().includes(searchValue);
    return categoryMatch && searchMatch;
  });
  displayRestaurants(filtered);
}

displayRestaurants(restaurants);
