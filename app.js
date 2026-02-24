const express = require("express");
const path = require("path");
const crypto = require("crypto");
const session = require("express-session");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

const books = [
  {
    id: 1,
    title: "JavaScript: The Elegant Way",
    author: "Nora Hayes",
    category: "Programming",
    price: 649,
    cover:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=800&q=80",
    description:
      "A practical and modern guide to core JavaScript patterns, clean syntax, and scalable app design."
  },
  {
    id: 2,
    title: "Node.js in Practice",
    author: "Arman Lee",
    category: "Programming",
    price: 799,
    cover:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80",
    description:
      "Build robust backend services with Express, APIs, authentication, and maintainable project structure."
  },
  {
    id: 3,
    title: "Whispers of Rain",
    author: "Elisa Ford",
    category: "Fiction",
    price: 499,
    cover:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    description:
      "A tender story of memory, chance encounters, and second beginnings set in a monsoon city."
  },
  {
    id: 4,
    title: "The Last Bookmark",
    author: "M. I. Harper",
    category: "Fiction",
    price: 549,
    cover:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80",
    description:
      "A literary mystery where every chapter reveals one hidden truth and one impossible choice."
  },
  {
    id: 5,
    title: "Mastering JEE Physics",
    author: "R. K. Sharma",
    category: "Entrance Exam",
    price: 899,
    cover:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    description:
      "Concept-first preparation for entrance exams with solved examples and mock test strategy."
  },
  {
    id: 6,
    title: "NEET Biology Blueprint",
    author: "Dr. Kavya Menon",
    category: "Entrance Exam",
    price: 849,
    cover:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
    description:
      "Topic-wise biology revision mapped to recent NEET trends and high-yield question banks."
  },
  {
    id: 7,
    title: "Engineering Mathematics Volume I",
    author: "Vikram Sen",
    category: "College Books",
    price: 729,
    cover:
      "https://images.unsplash.com/photo-1476275466078-4007374efbbe?auto=format&fit=crop&w=800&q=80",
    description:
      "A complete semester companion for calculus, matrices, and differential equations."
  },
  {
    id: 8,
    title: "Data Structures for University",
    author: "A. G. Mathews",
    category: "College Books",
    price: 779,
    cover:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80",
    description:
      "Understand arrays, linked lists, trees, and graphs with clear examples and lab exercises."
  },
  {
    id: 9,
    title: "Clean Code Patterns",
    author: "Denis Clarke",
    category: "Programming",
    price: 699,
    cover:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80",
    description:
      "Improve maintainability with practical refactoring and architecture patterns for real projects."
  },
  {
    id: 10,
    title: "Python for Problem Solving",
    author: "Rhea Morgan",
    category: "Programming",
    price: 629,
    cover:
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=800&q=80",
    description:
      "A beginner-friendly but deep guide to writing efficient Python code for interviews and contests."
  },
  {
    id: 11,
    title: "Midnight Letters",
    author: "Ivy Coleman",
    category: "Fiction",
    price: 519,
    cover:
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=800&q=80",
    description:
      "An emotional contemporary novel about anonymous letters that reconnect two lost friends."
  },
  {
    id: 12,
    title: "A City of Quiet Stars",
    author: "Leon Marsh",
    category: "Fiction",
    price: 589,
    cover:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=800&q=80",
    description:
      "A coming-of-age journey set in a mountain town where every promise is tested by time."
  },
  {
    id: 13,
    title: "CAT Quant Masterbook",
    author: "Prithvi Rao",
    category: "Entrance Exam",
    price: 929,
    cover:
      "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=800&q=80",
    description:
      "A complete quant prep resource with shortcuts, chapter tests, and full-length CAT mock sets."
  },
  {
    id: 14,
    title: "UPSC GS Foundation Notes",
    author: "Meera Kulkarni",
    category: "Entrance Exam",
    price: 999,
    cover:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80",
    description:
      "Structured notes for history, polity, geography, and current affairs for competitive preparation."
  },
  {
    id: 15,
    title: "Operating Systems Semester Guide",
    author: "Nitin Arora",
    category: "College Books",
    price: 759,
    cover:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80",
    description:
      "Clear explanations of processes, scheduling, memory management, and file systems with examples."
  },
  {
    id: 16,
    title: "Database Systems Handbook",
    author: "Farah Siddiqui",
    category: "College Books",
    price: 809,
    cover:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
    description:
      "Comprehensive coverage of SQL, normalization, transactions, indexing, and practical design tasks."
  }
];

const categories = ["Programming", "Fiction", "Entrance Exam", "College Books"];
const paymentModes = ["COD", "UPI", "CARD", "NET_BANKING", "WALLET"];
const users = [];
let nextUserId = 1;

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return { salt, hash };
}

function passwordsMatch(password, salt, expectedHash) {
  const computedHash = crypto.scryptSync(password, salt, 64).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(computedHash, "hex"), Buffer.from(expectedHash, "hex"));
}

function getUserById(id) {
  return users.find((user) => user.id === id) || null;
}

function getUserByUsername(username) {
  return users.find((user) => user.username.toLowerCase() === username.toLowerCase()) || null;
}

function sanitizeNextPath(nextPath) {
  if (typeof nextPath !== "string") {
    return "/";
  }

  if (nextPath.startsWith("/") && !nextPath.startsWith("//")) {
    return nextPath;
  }

  return "/";
}

function getCartTotals(cartItems) {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = cartItems.length ? 49 : 0;
  const total = subtotal + delivery;
  return { subtotal, delivery, total };
}

function requireAuth(req, res, next) {
  if (!req.session.userId) {
    const nextPath = encodeURIComponent(req.originalUrl || "/");
    return res.redirect(`/login?auth=1&next=${nextPath}`);
  }

  next();
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use(
  session({
    secret: "booknest-secret-key",
    resave: false,
    saveUninitialized: true
  })
);

app.use((req, res, next) => {
  req.session.cart = req.session.cart || [];
  const currentUser = getUserById(req.session.userId);
  if (!currentUser) {
    req.session.userId = null;
  }

  res.locals.loginSuccess = req.session.loginSuccess || false;
  req.session.loginSuccess = false;
  res.locals.currentUser = currentUser;
  res.locals.cartCount = req.session.cart.reduce((count, item) => count + item.qty, 0);
  next();
});

app.get("/signup", (req, res) => {
  if (req.session.userId) {
    return res.redirect("/");
  }

  res.render("signup", {
    title: "Sign Up",
    errors: {},
    formData: { name: "", username: "" },
    next: sanitizeNextPath(req.query.next)
  });
});

app.post("/signup", (req, res) => {
  if (req.session.userId) {
    return res.redirect("/");
  }

  const name = (req.body.name || "").trim();
  const username = (req.body.username || "").trim();
  const password = req.body.password || "";
  const confirmPassword = req.body.confirmPassword || "";
  const nextPath = sanitizeNextPath(req.body.next);
  const errors = {};

  if (!name) {
    errors.name = "Name is required.";
  }

  if (!username) {
    errors.username = "Username is required.";
  } else if (username.length < 3) {
    errors.username = "Username must be at least 3 characters.";
  } else if (getUserByUsername(username)) {
    errors.username = "That username is already taken.";
  }

  if (password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (Object.keys(errors).length) {
    return res.status(400).render("signup", {
      title: "Sign Up",
      errors,
      formData: { name, username },
      next: nextPath
    });
  }

  const { salt, hash } = hashPassword(password);
  const user = {
    id: nextUserId,
    name,
    username,
    passwordSalt: salt,
    passwordHash: hash
  };

  users.push(user);
  nextUserId += 1;
  res.redirect(`/login?registered=1&next=${encodeURIComponent(nextPath)}`);
});

app.get("/login", (req, res) => {
  if (req.session.userId) {
    return res.redirect("/");
  }

  res.render("login", {
    title: "Login",
    errors: {},
    formData: { username: "" },
    next: sanitizeNextPath(req.query.next),
    authRequired: req.query.auth === "1",
    signupSuccess: req.query.registered === "1"
  });
});

app.post("/login", (req, res) => {
  if (req.session.userId) {
    return res.redirect("/");
  }

  const username = (req.body.username || "").trim();
  const password = req.body.password || "";
  const nextPath = sanitizeNextPath(req.body.next);
  const errors = {};

  if (!username) {
    errors.username = "Username is required.";
  }

  if (!password) {
    errors.password = "Password is required.";
  }

  const user = username ? getUserByUsername(username) : null;
  if (!errors.username && !errors.password) {
    if (!user || !passwordsMatch(password, user.passwordSalt, user.passwordHash)) {
      errors.credentials = "Invalid username or password.";
    }
  }

  if (Object.keys(errors).length) {
    return res.status(401).render("login", {
      title: "Login",
      errors,
      formData: { username },
      next: nextPath,
      authRequired: false,
      signupSuccess: false
    });
  }

  req.session.userId = user.id;
  req.session.loginSuccess = true;
  res.redirect(nextPath);
});

app.post("/logout", (req, res) => {
  req.session.userId = null;
  res.redirect("/login");
});

app.get("/", (req, res) => {
  if (!req.session.userId) {
    if (users.length === 0) {
      return res.redirect("/signup");
    }

    return res.redirect("/login");
  }

  const search = (req.query.search || "").trim().toLowerCase();
  const activeCategory = req.query.category || "All";

  const filteredBooks = books.filter((book) => {
    const matchesSearch = !search || book.title.toLowerCase().includes(search);
    const matchesCategory =
      activeCategory === "All" || book.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  res.render("index", {
    title: "BookNest",
    books: filteredBooks,
    categories,
    activeCategory,
    search,
    orderPlaced: req.query.ordered === "1"
  });
});

app.get("/books/:id", requireAuth, (req, res) => {
  const book = books.find((item) => item.id === Number(req.params.id));
  if (!book) {
    return res.status(404).render("not-found", { title: "Not Found" });
  }

  res.render("book-detail", { title: book.title, book });
});

app.post("/cart/add/:id", requireAuth, (req, res) => {
  const bookId = Number(req.params.id);
  const book = books.find((item) => item.id === bookId);

  if (!book) {
    return res.redirect("/");
  }

  const existing = req.session.cart.find((item) => item.id === bookId);

  if (existing) {
    existing.qty += 1;
  } else {
    req.session.cart.push({
      id: book.id,
      title: book.title,
      price: book.price,
      cover: book.cover,
      qty: 1
    });
  }

  res.redirect(req.get("referer") || "/");
});

app.get("/cart", requireAuth, (req, res) => {
  const cartItems = req.session.cart;
  const { subtotal, delivery, total } = getCartTotals(cartItems);

  res.render("cart", {
    title: "Your Cart",
    cartItems,
    subtotal,
    delivery,
    total
  });
});

app.post("/cart/remove/:id", requireAuth, (req, res) => {
  const bookId = Number(req.params.id);
  req.session.cart = req.session.cart.filter((item) => item.id !== bookId);
  res.redirect("/cart");
});

app.get("/checkout", requireAuth, (req, res) => {
  const cartItems = req.session.cart;
  if (!cartItems.length) {
    return res.redirect("/cart");
  }

  const { subtotal, delivery, total } = getCartTotals(cartItems);
  res.render("checkout", {
    title: "Payment Details",
    cartItems,
    subtotal,
    delivery,
    total,
    paymentModes,
    errors: {},
    formData: {
      fullName: "",
      phone: "",
      address: "",
      paymentMode: "COD",
      upiId: "",
      cardName: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      bankName: "",
      walletName: ""
    }
  });
});

app.post("/order/place", requireAuth, (req, res) => {
  const cartItems = req.session.cart;
  if (!cartItems.length) {
    return res.redirect("/cart");
  }

  const formData = {
    fullName: (req.body.fullName || "").trim(),
    phone: (req.body.phone || "").trim(),
    address: (req.body.address || "").trim(),
    paymentMode: (req.body.paymentMode || "").trim().toUpperCase(),
    upiId: (req.body.upiId || "").trim(),
    cardName: (req.body.cardName || "").trim(),
    cardNumber: (req.body.cardNumber || "").replace(/\s+/g, ""),
    expiry: (req.body.expiry || "").trim(),
    cvv: (req.body.cvv || "").trim(),
    bankName: (req.body.bankName || "").trim(),
    walletName: (req.body.walletName || "").trim()
  };

  const errors = {};
  if (!formData.fullName || formData.fullName.length < 2) {
    errors.fullName = "Enter your full name.";
  }

  if (!/^\d{10}$/.test(formData.phone)) {
    errors.phone = "Enter a valid 10-digit phone number.";
  }

  if (!formData.address || formData.address.length < 10) {
    errors.address = "Enter a valid delivery address.";
  }

  if (!paymentModes.includes(formData.paymentMode)) {
    errors.paymentMode = "Select a payment mode.";
  }

  if (formData.paymentMode === "UPI" && !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(formData.upiId)) {
    errors.upiId = "Enter a valid UPI ID.";
  }

  if (formData.paymentMode === "CARD") {
    if (!formData.cardName) {
      errors.cardName = "Cardholder name is required.";
    }

    if (!/^\d{12,19}$/.test(formData.cardNumber)) {
      errors.cardNumber = "Enter a valid card number.";
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiry)) {
      errors.expiry = "Use MM/YY format.";
    }

    if (!/^\d{3,4}$/.test(formData.cvv)) {
      errors.cvv = "Enter a valid CVV.";
    }
  }

  if (formData.paymentMode === "NET_BANKING" && !formData.bankName) {
    errors.bankName = "Select your bank.";
  }

  if (formData.paymentMode === "WALLET" && !formData.walletName) {
    errors.walletName = "Select your wallet provider.";
  }

  if (Object.keys(errors).length) {
    const { subtotal, delivery, total } = getCartTotals(cartItems);
    return res.status(400).render("checkout", {
      title: "Payment Details",
      cartItems,
      subtotal,
      delivery,
      total,
      paymentModes,
      errors,
      formData
    });
  }

  req.session.cart = [];
  res.redirect("/?ordered=1");
});

app.use((req, res) => {
  res.status(404).render("not-found", { title: "Not Found" });
});

const server = app.listen(PORT, () => {
  console.log(`BookNest running on http://localhost:${PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(
      `Port ${PORT} is already in use. Stop the process using this port or run with a different port, e.g. "$env:PORT=3001; node app.js".`
    );
    process.exit(1);
  }

  throw error;
});
