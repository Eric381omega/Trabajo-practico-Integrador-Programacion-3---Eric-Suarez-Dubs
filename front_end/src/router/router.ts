import { renderLogin } from "../pages/auth/login";
import { renderRegister } from "../pages/auth/register";

import { renderHome } from "../pages/store/home";
import { renderCart } from "../pages/store/cart";
import { renderCheckout } from "../pages/store/checkout";
import { renderMyOrders } from "../pages/store/my-orders";
import { renderProductDetail } from "../pages/store/product-detail";

import { renderDashboard } from "../pages/admin/dashboard";
import { renderCategories } from "../pages/admin/categories";
import { renderProducts } from "../pages/admin/products";
import { renderOrders } from "../pages/admin/orders";

import {
getCurrentUser,
isAdmin
} from "../utils/auth";

export function router(): void {

const hash =
location.hash || "#/login";

const user =
getCurrentUser();

if (
!user &&
hash !== "#/login" &&
hash !== "#/register"
) {
location.hash = "#/login";
return;
}

if (
hash.startsWith("#/product/")
) {

const id =
  Number(
    hash.split("/")[2]
  );

renderProductDetail(id);

return;

}

switch (hash) {


case "#/login":
  renderLogin();
  break;

case "#/register":
  renderRegister();
  break;

case "#/home":
  renderHome();
  break;

case "#/cart":
  renderCart();
  break;

case "#/checkout":
  renderCheckout();
  break;

case "#/my-orders":
  renderMyOrders();
  break;

case "#/admin/dashboard":

  if (!isAdmin()) {
    location.hash = "#/home";
    return;
  }

  renderDashboard();
  break;

case "#/admin/categories":

  if (!isAdmin()) {
    location.hash = "#/home";
    return;
  }

  renderCategories();
  break;

case "#/admin/products":

  if (!isAdmin()) {
    location.hash = "#/home";
    return;
  }

  renderProducts();
  break;

case "#/admin/orders":

  if (!isAdmin()) {
    location.hash = "#/home";
    return;
  }

  renderOrders();
  break;

default:
  location.hash = "#/login";


}
}
