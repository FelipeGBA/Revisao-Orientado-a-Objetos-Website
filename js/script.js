      class Produto {
        constructor(id, nome, preco, img) {
          this.id = id;
          this.nome = nome;
          this.preco = preco;
          this.qtd = 0;
          this.img = img;
        }
      }

      class Carrinho {
        constructor() {
          this.itens = [];
          this.total = 0;
        }

        adicionar(produto, quantidade) {

          const itemExistente = this.itens.find(
            (item) => item.id === produto.id
          );

          if (itemExistente) {
            itemExistente.qtd += quantidade;
          } else {
            const novoItem = new Produto(
              produto.id,
              produto.nome,
              produto.preco,
              produto.img
            );
            novoItem.qtd = quantidade;
            this.itens.push(novoItem);
          }

          this.atualizar();
          alert(`${quantidade} ${produto.nome} adicionado(s) ao carrinho!`);
        }

        remover(id) {
          this.itens = this.itens.filter((item) => item.id !== id);
          this.atualizar();
        }

        atualizar() {
          const divItens = document.getElementById("itens-carrinho");
          const divTotal = document.getElementById("total");

          divItens.innerHTML = "";

          
          this.total = 0;

          this.itens.forEach((item) => {
            const itemDiv = document.createElement("div");
            itemDiv.className = "item-carrinho";
            itemDiv.innerHTML = `
                        <img src="${item.img}" alt="${item.nome}" class="produto-image">
                        <span>${item.nome} - ${item.qtd}x R$ ${item.preco.toFixed(2)}</span>
                        <button onclick="carrinho.remover(${item.id})">Remover</button>
                    `;
            divItens.appendChild(itemDiv);

            this.total += item.qtd * item.preco;
          });

          
          divTotal.textContent = `Total: R$ ${this.total.toFixed(2)}`;
        }
      }
      
      const produtos = [
        new Produto(1, "Controle Sony Dualsense Sem Fio PlayStation 5", 299,"../img/controle.png"),
        new Produto(2, "Cadeira Gamer KBM! GAMING Tempest CG500", 849,"../img/cadeira.png"),
        new Produto(3, "Fone de Ouvido JBL Wave Beam 2", 399,"../img/fone.png"),
      ];
      
      const carrinho = new Carrinho();

      
      function mostrarProdutos() {
        const divProdutos = document.getElementById("produtos");

        produtos.forEach((produto) => {
          const div = document.createElement("div");
          div.className = "produto";
          div.innerHTML = `
                    <img src="${produto.img}" alt="${produto.nome}" class="produto-image">
                    <span>${produto.nome}</span>
                    <span class="preco"> R$ ${produto.preco.toFixed(2)}</span>
                    <button onclick="carrinho.adicionar(produtos[${produtos.indexOf(produto)}], 1)">Adicionar</button>
                `;
          divProdutos.appendChild(div);
        });
      }

      
      window.onload = mostrarProdutos;