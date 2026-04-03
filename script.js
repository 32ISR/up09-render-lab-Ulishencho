async function fetchData() {
    const data = await fetch( "https://kitek.ktkv.dev/marketplace/api/items" );

    const json = await data.json();
    const container = document.getElementById("items-container");

    json.forEach(function (item) {
        const div = document.createElement("div");
        div.className = "item-card";

        div.innerHTML = ` <img src="${item.imageUrl}"
                class="item-image"
                alt="${item.title}" />

            <div class="item-content">
                <span class="status-badge status-active"> Активно </span>
                <h3 class="item-title">${item.title}</h3>

                <p class="item-description">
                    ${item.description || "Описание отсутствует"}
                </p>

                <div class="item-footer">
                    <div>
                        <div class="item-price">   ${item.price} ₽
                        </div>
                            <div class="bid-info">
                            Текущая ставка: ${item.highestBid} ₽
                            <span class="bid-count">${item.bidCount}</span>
                            </div>
                    </div>
                    <div class="item-meta">
                        <span class="item-seller">
                            Продавец: ${item.username || "Неизвестно"}
                        </span>
                    </div>
                </div>
            </div> `;

        container.appendChild(div);
    });
}
fetchData();