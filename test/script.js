// let users

// fetch('https://jsonplaceholder.typicode.com/users', {method:'GET'})
// .then((res) => {
//     console.log([...res.headers])
//     return res.json()
// })
// .then((json) => {
//     console.log(json)
//     users = [...json]
//     console.log(users)
// })

// console.log(users)

document.querySelector("#addForm").addEventListener('submit', function (ev) {
    ev.preventDefault()

    let formData = new FormData(ev.target)
    let productObj = Object.fromEntries([...formData])
    console.log(productObj)

    async function addProductFetch(url) {
        let res = await fetch(url,
            {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(productObj)
            })
        let data = await res.json()
        if (data.case) {
            productObj.id = data.id
            printProduct(productObj)
            // getUsers('http://localhost:5000/goods') //COX BAHALI USULDUR
        }
    }

    addProductFetch('http://localhost:5000/add-admin/')
})

function deleteButton(id, product) {
    console.log(id, product)
    async function deleteProductFetch(url) {
        let res = await fetch(url + id, { method: 'DELETE' })
        let data = await res.json()
        if (data.case) {
            product.remove()
        }
        // getUsers('http://localhost:5000/goods') //COX BAHALI USULDUR
    }

    deleteProductFetch('http://localhost:5000/delete-admin/')
}

function editFormFetch(ev,id) {
    ev.preventDefault()

    let formData = new FormData(ev.target)
    let productObj = Object.fromEntries([...formData])
    console.log(productObj)

    async function editProductFetch(url) {
        let res = await fetch(url + id,
            {
                method: 'PUT',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(productObj)
            })
        let data = await res.json()
        if (data.case) {
            getUsers('http://localhost:5000/goods') //COX BAHALI USULDUR
        }
    }

    editProductFetch('http://localhost:5000/change-admin/')
}

function printProduct(productItem) {
    let product = document.createElement('li')
    product.dataset.id = productItem.id
    product.innerHTML = `<p class="product-name">${productItem.product_name}</p>
        <p class="product-name">${productItem.product_description}</p>
        <p class="product-name">${productItem.product_price}</p>
        <p class="product-name">${productItem.store_name}</p>
        <p class="product-name">${productItem.store_address}</p>
        <button id="deleteButton">DELETE PRODUCT</button>
        <div>
            <button id="editButton">EDIT PRODUCT</button>
            <form style="display:none" id="editForm">
                <input type="text"  id="product_name" name="product_name">
                <input type="text"  id="product_description" name="product_description">
                <input type="text"  id="product_price" name="product_price">
                <input type="text" id="store_name" name="store_name">
                <input type="text"  id="store_address" name="store_address">
                <button>ADD</button>
            </form>
        <div>
        `

    product.querySelector('#deleteButton').addEventListener('click', () => deleteButton(productItem.id, product))
    product.querySelector('#editButton').addEventListener('click', function () {
        let editForm = product.querySelector('#editForm')
        console.log(editForm.style.display)
        editForm.style.display === 'none'
            ? editForm.style.display = 'block'
            : editForm.style.display = 'none'

            editForm.querySelector('#product_name').value = productItem.product_name
            editForm.querySelector('#product_description').value = productItem.product_description
            editForm.querySelector('#product_price').value = productItem.product_price
            editForm.querySelector('#store_name').value = productItem.store_name
            editForm.querySelector('#store_address').value = productItem.store_address
    })

    product.querySelector("#editForm").addEventListener('submit', (ev) =>editFormFetch(ev, productItem.id))

    document.querySelector("#list").appendChild(product)
}

function printGoods(arr) {
    document.querySelector("#list").innerHTML = ''
    arr.forEach(element => {
        printProduct(element)
    });
}

async function getUsers(url) {
    let res = await fetch(url, { method: 'GET' })
    let data = await res.json()
    printGoods(data)
    console.log(data)
}

getUsers('http://localhost:5000/goods')