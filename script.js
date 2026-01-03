
async function github() {
    const response = await fetch("https://api.github.com/users");
    if (!response.ok) {
        throw new Error("Requested data not available");
    }
    const data = await response.json();
    console.log(data);
    const parent = document.getElementById("first")
    for (let user of data) {
        try {
            const element = document.createElement('div');
            element.classList.add("user")
            const image = document.createElement("img");
            image.src = user.avatar_url;

            const userName = document.createElement("h2");
            userName.textContent = user.login;
            const anchor = document.createElement('a');
            anchor.href = user.html_url;
            anchor.textContent = "Visit Profile";
            element.append(image, userName, anchor);
            parent.append(element);
            anchor.target = "_blank";
        }
        catch (error) {
            console.log("error")
        }
    }
}

github();
