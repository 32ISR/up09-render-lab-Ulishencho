async function fetchData() {
    const data = await fetch( "https://kitek.ktkv.dev/marketplace/api/items" );

    const json = await data.json();
    const container = document.getElementById("items-container");
    let html = "";

    json.forEach(function (item) {
        const div = document.createElement("div");
        div.className = "item-card";