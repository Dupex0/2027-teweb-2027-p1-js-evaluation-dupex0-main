const folderName = "smartphones";
let products;
fetch(`data/${folderName}/products.json`).then(res => res.json()).then(data => {
  console.log(data);
  products = data.products;

  // Ecrivez ici le code à exécuter pour afficher les produits dans la page HTML
        function createProductCard(product) {
            return `
                <article class="product-card">
                    <div class="product-image">

                        <img src="${product.images[0]}"
                             id="${product.id}"
                             alt="${product.title}">

                        <div class="favorite-button-wrapper">
                            <button class="favorite-button" type="button"
                                aria-label="Ajouter ${product.title} aux favoris">

                                <i class="fa-regular fa-heart"></i>
                                <i class="fa-solid fa-heart hidden"></i>

                            </button>
                        </div>

                    </div>

                    <div class="product-info">
                        <h3>${product.title}</h3>
                        <p class="product-description">${product.description}</p>
                        <p class="product-rating">⭐ ${product.rating}</p>
                        <p class="product-stock">Stock : ${product.stock}</p>
                        <p class="product-brand">Marque : ${product.brand}</p>
                        <h3>${product.price} €</h3>
                    </div>

                </article>
            `;
        }

        // Récupérer le conteneur
        const productsContainer = document.querySelector("#productsContainer");

        // Afficher les produits
        let productsHTML = "";

        products.forEach((product) => {
            productsHTML += createProductCard(product);
        });

        productsContainer.innerHTML = productsHTML;

        // Gérer les boutons favoris
        const boutons = document.querySelectorAll(".favorite-button");

        boutons.forEach((bouton) => {
            bouton.addEventListener("click", () => {

                const coeurVide = bouton.querySelector(".fa-regular");
                const coeurPlein = bouton.querySelector(".fa-solid");

                coeurVide.classList.toggle("hidden");
                coeurPlein.classList.toggle("hidden");

            });
        });

    });