const instance = axios.create({
  baseURL: "http://localhost:4444" + "/api/",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

const getArticle = async () => {
  console.log("functions works");
  try {
    const response = await instance.get("/articles");
    console.log(response);
  } catch (error) {}
};
const addArticle = async (event, form) => {
  id = "69248758b0b3354a62cc7a4f";
  event.preventDefault();
  console.log(form.article.value);
  try {
    const response = await instance.post("/articles", {
      title: form.title.value,
      text: form.text.value,
      userId: id,
    });
    console.log(response);
    // getArticles();
  } catch (error) {}
};

const addUser = async (event, form) => {
  event.preventDefault();
  const formData = new FormData();
  formData.append("name", form.name.value);
  formData.append("email", form.email.value);
  formData.append("password", form.password.value);
  formData.append("avatar", form.avatar.files[0]);
  console.log(form.avatar);

  try {
    const response = await instance.post("/users", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    console.log(response);
  } catch (error) {
    console.log(error);
  }
};

getAllUsers = async () => {
  try {
    const response = await instance.get("/users");
    console.log("Users fetched:", response.data);
  } catch (error) {
    console.error("Error fetching users:", error.message);
  }
};

const updateUser = async (event, form) => {
  event.preventDefault();
  const id = "7a74df57-6bd1-49ed-9413-d5e6ef5bdbbf";

  try {
    const response = await instance.put(`/users/${id}`, {
      email: form.email.value,
    });

    console.log("User updated:", response.data);
  } catch (error) {
    console.error("Error updating user:", error.message);
  }
};

const deleteUser = async () => {
  try {
    const id = "69248582003aa4e6f8336363";
    const response = await instance.delete(`/users/${id}`, {
      headers: {
        authorization:
          "bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5MjQ4NzU4YjBiMzM1NGE2MmNjN2E0ZiIsImVtYWlsIjoibmF0aWEuMzY5QGxhdy50c3UuZ2UiLCJpYXQiOjE3NjQwMDQzOTAsImV4cCI6MTc2NDAwNzk5MH0.H6cYQXfMYfIQhNvp96c-9Cfp5z4hovYJ0zygm-koNbg",
      },
    });
    console.log(response.data);
  } catch (error) {
    console.error("Error deleting user:", error.message);
  }
};

const login = async (event, form) => {
  event.preventDefault();
  try {
    const response = await instance.post("/login", {
      email: form.email.value,
      password: form.password.value,
    });
    console.log("logged in successfully:", response.data);
  } catch (error) {
    console.error("error logginn in", error.message);
  }
};
