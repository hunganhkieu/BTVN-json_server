const url = "http://localhost:3000/products";

const products = document.getElementById("products");
const form = document.getElementById("form-product");

function render() {
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      let content = "";
      data.forEach((item) => {
        content += `
        <tr>
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.price}</td>
            <td>
                <button class="btn-danger" data-id="${item.id}">Xóa</button>
            </td>
        </tr>
        `;
      });
      products.innerHTML = content;
      document.querySelectorAll(".btn-danger").forEach((btn) => {
        btn.addEventListener("click", remove);
      });
    })
    .catch((err) => {
      console.log(err);
    });
}

function remove(event) {
  const id = event.target.getAttribute("data-id");
  if (!confirm("bạn có muốn xóa không?")) return;

  fetch(`${url}/${id}`, {
    method: "DELETE",
  })
    .then((res) => {
      if (!res.ok) throw new Error("Xóa thất bại");
      alert("Xóa sản phẩm thành công");
      render();
    })
    .catch((err) => console.log(err));
}
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);
  //   console.log(data);

  if (!data.name || data.name.length < 3) {
    alert("Tên phải từ 3 ký tự trở lên");
    return;
  }
  if (!data.price || data.price <= 1) {
    alert("Giá phải lớn hơn 1");
    return;
  }
  fetch(url, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      alert("Thêm sản phẩm thành công");
      form.reset();
      render();
    })
    .catch((err) => console.log(err));
});

render();
