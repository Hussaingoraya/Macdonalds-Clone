import breakfast from '/images/category/breakfast-pk-new-.jpg'
import beef from '/images/category/beef-img.jpg'
import beverages from '/images/category/beverages-pk-new.jpg'
import chieckenandfish from '/images/category/chicken-and-fish.jpg'
import chicken from '/images/category/chicken.png'
import deserts from '/images/category/desserts-pk-new.jpg'
import extravalue from '/images/category/extra-value-meals-pk-new.jpg'
import fries from '/images/category/fries-and-sides.jpg'
import happymeal from '/images/category/happy-meals-pk-new.jpg'
import mcfa from '/images/category/McCafe-pk-new.jpg'
import wraps from '/images/category/wraps.png'
import wrapone from '/images/wraps/BBQ-Wrap-178x178.png'
import wraptwo from '/images/wraps/Cheese-Mayo-Wrap-178x178.png'
import wrapthree from '/images/wraps/Chipotle-Wrap-178x178.png'
import be1 from '/images/bevarages/Chocolate-Shake-1-178x178.png'
import be2 from '/images/bevarages/Coke-1-178x178.png'
import be3 from '/images/bevarages/Fanta-1-178x178.png'
import be4 from '/images/bevarages/Juice-178x178.png'
import be5 from '/images/bevarages/Milo-1-178x178.png'
import be6 from '/images/bevarages/Sprite-1-178x178.png'
export const menuCategories = [
    { id: 1, title: "Breakfast", img: breakfast },
    { id: 2, title: "Burgers", img: beef },
    { id: 3, title: "Chicken & Fish", img: chieckenandfish },
    { id: 4, title: "Fries & Chicken", img: fries },
    { id: 5, title: "Beverages", img: beverages },
    { id: 6, title: "Desserts", img: deserts },
    { id: 7, title: "Happy Meal", img: happymeal },
    { id: 8, title: "Salads", img: chicken },
    { id: 9, title: "McCafe", img: mcfa },
    { id: 10, title: "Snacks & Wraps", img: wraps },
    { id: 11, title: "Value Meals", img: extravalue }
];

export const menuData = [
    {
        id: 1,
        title: "Breakfast",
        items: [
            { id: 101, title: "Omelette McMuffin", img: "/images/breakfast/Chicken-Muffin-3-178x178 copy.png", description: "Fluffy omelette served in a warm English muffin with cheese." },
            { id: 102, title: "Chicken Sausage McMuffin", img: "/images/breakfast/Chicken-Muffin-3-178x178.png", description: "Juicy chicken sausage patty layered with cheese in a toasted muffin." },
            { id: 103, title: "Chicken Sausage McMuffin", img: "/images/breakfast/Chicken-Sausage-McMufﬁnTM-1-178x178.png", description: "Classic chicken sausage with creamy cheese in a soft muffin bun." },
            { id: 104, title: "Egg McMuffin Meal", img: "/images/breakfast/Chicken-Sausage-McMufﬁnTM-with-Egg-1-178x178.png", description: "Egg, chicken sausage, and cheese combo meal with hash browns & drink." },
            { id: 105, title: "Egg N’ Sausage Wrap", img: "/images/breakfast/Egg-n-Cheese-McMufﬁnTM-2-178x178.png", description: "Scrambled egg and sausage wrapped in a soft tortilla with cheese." },
            { id: 106, title: "Hotcakes", img: "/images/breakfast/Omelette-McMufﬁn-178x178.png", description: "Fluffy golden pancakes served with butter and syrup." }
        ]
    },
    {
        id: 2,
        title: "Burgers",
        items: [
            { id: 201, title: "Big Mac", img: "/images/burgers/01-Bigmac-178x178.png", description: "Two beef patties, lettuce, cheese, pickles, and Big Mac sauce." },
            { id: 202, title: "McChicken", img: "/images/burgers/02-McRoyale-178x178.png", description: "Crispy chicken fillet topped with lettuce and mayo in a soft bun." },
            { id: 203, title: "Quarter Pounder with Cheese", img: "/images/burgers/04-Double-Cheese-Burger-178x178.png", description: "Juicy quarter-pound beef patty with cheese, onions, and pickles." },
            { id: 204, title: "Chicken McGrill", img: "/images/burgers/05-Cheese-Burger-178x178.png", description: "Tender grilled chicken breast with fresh lettuce and mayo." },
            { id: 205, title: "Filet-O-Fish", img: "/images/burgers/010-QTR-Pounder-with-cheese-178x178.png", description: "Golden fried fish fillet with tartar sauce and cheese in a steamed bun." },
            { id: 206, title: "Double Cheeseburger", img: "/images/burgers/cheese-burger-1-178x178.png", description: "Two juicy beef patties with melted cheese and pickles." }
        ]
    },
    {
        id: 4,
        title: "Fries & Chicken",
        items: [
            { id: 301, title: "Big Mac Meal", img: "/images/friesandchicken/015-9pc-Nuggets-178x178.png", description: "Big Mac served with golden fries and an ice-cold drink." },
            { id: 302, title: "McChicken Meal", img: "/images/friesandchicken/chicken-tenders-178x178.png", description: "Crispy McChicken with fries and drink." },
            { id: 303, title: "Quarter Pounder Meal", img: "/images/friesandchicken/Regular-Fries-1-178x178.png", description: "Quarter Pounder burger with crispy fries and drink." }
        ]
    },
    {
        id: 3,
        title: "Chicken & Fish",
        items: [
            { id: 401, title: "McNuggets (6 pcs)", img: "/images/chickenandfish/06-McCrispy-178x178.png", description: "Six golden chicken nuggets served with your choice of dip." },
            { id: 402, title: "McNuggets (9 pcs)", img: "/images/chickenandfish/011-Fof-178x178.png", description: "Nine crispy chicken nuggets with dipping sauce." }
        ]
    },
    {
        id: 7,
        title: "Happy Meal",
        items: [
            { id: 501, title: "Hamburger Happy Meal", img: "/images/happymeal/Beef-Burger-178x178.png", description: "Classic hamburger with fries, drink, and a fun toy." },
            { id: 502, title: "Cheeseburger Happy Meal", img: "/images/happymeal/cheese-burger-1-178x178.png", description: "Cheeseburger served with fries, drink, and toy." },
            { id: 503, title: "McNuggets Happy Meal", img: "/images/happymeal/Chicken-Burger-1-178x178.png", description: "Chicken nuggets with fries, drink, and a toy." },
            { id: 504, title: "McChicken Happy Meal", img: "/images/happymeal/happy-books-178x178.png", description: "Mini McChicken sandwich with fries, drink, and toy." },
            { id: 505, title: "Fish Burger Happy Meal", img: "/images/happymeal/Nuggets-178x178.png", description: "Fish burger with fries, drink, and a toy." }
        ]
    },
    {
        id: 8,
        title: "Sides",
        items: [
            { id: 601, title: "French Fries (Small)", img: "/images/fries-small.png", description: "Crispy golden fries in a small portion." },
            { id: 602, title: "French Fries (Medium)", img: "/images/fries-medium.png", description: "Medium serving of our world-famous fries." },
            { id: 603, title: "French Fries (Large)", img: "/images/fries-large.png", description: "Large fries for when you're really hungry." },
            { id: 604, title: "Apple Pie", img: "/images/apple-pie.png", description: "Crispy pastry filled with hot cinnamon apple filling." },
            { id: 605, title: "Hash Browns", img: "/images/hash-browns.png", description: "Golden fried shredded potatoes, perfect for breakfast." },
            { id: 606, title: "Corn Cup", img: "/images/corn-cup.png", description: "Sweet and buttery corn in a cup." }
        ]
    },
    {
        id: 6,
        title: "Desserts",
        items: [
            { id: 701, title: "Sundae Chocolate", img: "/images/deserts/Apple-Pie-1-178x178.png", description: "Vanilla soft serve topped with rich chocolate syrup." },
            { id: 702, title: "Sundae Strawberry", img: "/images/deserts/Double-Chocolate-Pie-178x178.png", description: "Vanilla soft serve with sweet strawberry topping." },
            { id: 703, title: "McFlurry Oreo", img: "/images/deserts/Hot-Fudge-Sundae-178x178.png", description: "Vanilla soft serve mixed with crunchy Oreo pieces." },
            { id: 704, title: "Apple Pie", img: "/images/deserts/Oreo-McFlurry-New-178x178.png", description: "Crispy apple pie served warm." },
            { id: 705, title: "Soft Serve Cone", img: "/images/deserts/Strawberry-Sundae-178x178.png", description: "Creamy vanilla soft serve in a crispy cone." },
            { id: 706, title: "Brownie with Ice Cream", img: "/images/deserts/Vanilla-Cone-1-178x178.png", description: "Warm chocolate brownie served with vanilla ice cream." }
        ]
    },
    {
        id: 5,
        title: "Beverages",
        items: [
            { id: 801, title: "Coca-Cola", img: be2, description: "Chilled classic Coca-Cola." },
            { id: 802, title: "Sprite", img: be6, description: "Refreshing lemon-lime soda." },
            { id: 803, title: "Fanta", img: be3, description: "Sweet and fruity orange soda." },
            { id: 804, title: "Iced Tea", img: be1, description: "Cool and refreshing iced tea." },
            { id: 805, title: "Hot Chocolate", img: be1, description: "Rich and creamy hot chocolate drink." },
            { id: 806, title: "Juice", img: be4, description: "Fresh and chilled fruit juice." }
        ]
    },
    {
        id: 9,
        title: "McCafe",
        items: [
            { id: 901, title: "Cappuccino", img: "/images/mcface/Cappuccino-2-178x178.png", description: "Smooth espresso topped with frothy milk." },
            { id: 902, title: "Latte", img: "/images/mcface/Caramel-Iced-Latte-178x178.png", description: "Rich espresso blended with steamed milk." },
            { id: 903, title: "Mocha", img: "/images/mcface/Hazlenut-Iced-Latte-178x178.png", description: "Chocolate and coffee in one delicious cup." },
            { id: 904, title: "Espresso", img: "/images/mcface/Latte-2-178x178.png", description: "Strong and rich shot of pure espresso." },
            { id: 905, title: "Iced Latte", img: "/images/mcface/Lemon-Iced-Tea-178x178.png", description: "Chilled espresso with milk and ice." },
            { id: 906, title: "Caramel Macchiato", img: "/images/mcface/Mocha-1-178x178.png", description: "Espresso with milk and sweet caramel drizzle." }
        ]
    },
    {
        id: 10,
        title: "Snacks & Wraps",
        items: [
            { id: 1001, title: "Chipotle Wrap", img: wrapone, description: "Grilled chicken with smoky chipotle sauce in a tortilla." },
            { id: 1002, title: "Cheesy Mayo", img: wraptwo, description: "Crispy chicken with cheese and mayo in a tortilla wrap." },
            { id: 1003, title: "BBQ Wrap", img: wrapthree, description: "Tender chicken with tangy BBQ sauce wrapped in tortilla." }
        ]
    },
    {
        id: 11,
        title: "Specials",
        items: [
            { id: 1101, title: "Double Big Mac", img: "/images/double-big-mac.png", description: "Four beef patties with Big Mac sauce, lettuce, and cheese." },
            { id: 1102, title: "Spicy McChicken Deluxe", img: "/images/spicy-mcchicken-deluxe.png", description: "Crispy chicken with spicy mayo, lettuce, and tomato." },
            { id: 1103, title: "BBQ Angus Burger", img: "/images/bbq-angus-burger.png", description: "Premium Angus beef patty with BBQ sauce and cheddar." },
            { id: 1104, title: "Loaded Fries", img: "/images/loaded-fries.png", description: "Crispy fries topped with cheese, bacon, and sauce." },
            { id: 1105, title: "Grilled Chicken Sandwich", img: "/images/grilled-chicken-sandwich.png", description: "Grilled chicken breast with fresh veggies and sauce." },
            { id: 1106, title: "Crispy Chicken Supreme", img: "/images/crispy-chicken-supreme.png", description: "Crispy chicken fillet with lettuce, cheese, and sauce." }
        ]
    }
];



