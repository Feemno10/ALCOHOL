<template>
<div class="min-h-screen flex bg-zinc-950 text-white">

<!-- SIDEBAR -->
<aside class="sidebar">

<h2 class="logo">Admin</h2>

<button @click="tab='dashboard'" class="nav-btn">Dashboard</button>
<button @click="tab='categories'" class="nav-btn">Category</button>
<button @click="tab='products'" class="nav-btn">Product</button>

<div class="mt-auto">
<button @click="logout" class="nav-btn logout">
Logout
</button>
</div>

</aside>

<!-- MAIN -->
<div class="flex-1 flex flex-col">

<!-- TOP BAR -->
<header class="topbar">
<h1 class="page-title">{{ tab }}</h1>
</header>

<!-- CONTENT -->
<main class="content">

<!-- DASHBOARD -->
<div v-if="tab==='dashboard'" class="grid grid-cols-2 gap-6">

<div class="stat-card">
<p>หมวดหมู่</p>
<h2>{{ categories.length }}</h2>
</div>

<div class="stat-card">
<p>สินค้า</p>
<h2>{{ products.length }}</h2>
</div>

</div>


<!-- CATEGORY -->
<div v-if="tab==='categories'" class="space-y-6">

<div class="card">

<input v-model="categoryName" placeholder="ชื่อหมวดหมู่" class="input"/>

<div class="flex gap-3 mt-4">
<button @click="saveCategory" class="btn-primary">Save</button>
<button v-if="editingId" @click="resetCategory" class="btn-secondary">
Cancel
</button>
</div>

</div>

<div class="card">
<table class="table">

<tr v-for="c in categories" :key="c.category_id">
<td>{{ c.category_id }}</td>
<td>{{ c.name }}</td>
<td>
<button @click="editCategory(c)">Edit</button>
<button @click="deleteCategory(c.category_id)" class="text-red-400 ml-3">Delete</button>
</td>
</tr>

</table>
</div>

</div>


<!-- PRODUCT -->
<div v-if="tab==='products'" class="space-y-6">

<!-- FORM -->
<div class="card grid grid-cols-2 gap-4">

<input v-model="productForm.product_name" placeholder="ชื่อสินค้า" class="input"/>
<input v-model="productForm.price" placeholder="ราคา" class="input"/>
<input v-model="productForm.stock" placeholder="Stock" class="input"/>

<select v-model="productForm.category_id" class="input">
<option value="">เลือกหมวดหมู่</option>
<option v-for="c in categories" :key="c.category_id" :value="c.category_id">
{{ c.name }}
</option>
</select>

<textarea v-model="productForm.description" placeholder="รายละเอียด"
class="input col-span-2"/>

<input type="file" @change="handleFileUpload" class="col-span-2"/>

<div class="col-span-2 flex gap-3">
<button @click="saveProduct" class="btn-primary">Save</button>
<button v-if="editingProductId" @click="resetProduct" class="btn-secondary">
Cancel
</button>
</div>

</div>

<!-- TABLE -->
<div class="card">
<table class="table">

<thead>
<tr>
<th>ID</th>
<th>รูป</th>
<th>ชื่อ</th>
<th>ราคา</th>
<th>จัดการ</th>
</tr>
</thead>

<tbody>

<tr v-for="p in products.filter(p => p)" :key="p.product_id">

<td>{{ p.product_id }}</td>

<td>
<img v-if="p?.image_url"
:src="`http://localhost:3003${p.image_url}`"
class="w-14 h-14 rounded"/>
</td>

<td>{{ p.product_name }}</td>
<td>฿ {{ Number(p.price).toLocaleString() }}</td>

<td>
<button @click="editProduct(p)">Edit</button>
<button @click="deleteProduct(p.product_id)" class="text-red-400 ml-3">Delete</button>
</td>

</tr>

</tbody>
</table>
</div>

</div>

</main>
</div>
</div>
</template>

<script setup>
/* 🔥 Logic เดิมทุกบรรทัด */
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"
import api from "../services/api"

const router = useRouter()
const tab = ref("dashboard")

const categories = ref([])
const categoryName = ref("")
const editingId = ref(null)

const products = ref([])
const editingProductId = ref(null)

const productForm = ref({
product_name:"",
description:"",
price:"",
stock:"",
category_id:"",
image:null
})

const loadCategories = async ()=>{
const res = await api.get("/category")
categories.value = res.data || []
}

const loadProducts = async ()=>{
const res = await api.get("/products")
products.value = res.data || []
}

const saveCategory = async ()=>{
if(!categoryName.value) return
if(editingId.value){
await api.put(`/category/${editingId.value}`,{ name: categoryName.value })
}else{
await api.post("/category",{ name: categoryName.value })
}
resetCategory()
loadCategories()
}

const editCategory = (c)=>{
editingId.value = c.category_id
categoryName.value = c.name
}

const deleteCategory = async(id)=>{
await api.delete(`/category/${id}`)
loadCategories()
}

const resetCategory = ()=>{
editingId.value = null
categoryName.value = ""
}

const handleFileUpload = (e)=>{
productForm.value.image = e.target.files[0]
}

const saveProduct = async ()=>{
const formData = new FormData()

Object.keys(productForm.value).forEach(key=>{
if(key==="image"){
if(productForm.value.image){
formData.append("image",productForm.value.image)
}
}else{
formData.append(key,productForm.value[key])
}
})

if(editingProductId.value){
await api.put(`/products/${editingProductId.value}`,formData)
}else{
await api.post("/products",formData)
}

resetProduct()
loadProducts()
}

const editProduct = (p)=>{
editingProductId.value = p.product_id
productForm.value = { ...p , image:null }
}

const deleteProduct = async(id)=>{
await api.delete(`/products/${id}`)
loadProducts()
}

const resetProduct = ()=>{
editingProductId.value = null
productForm.value = {
product_name:"",
description:"",
price:"",
stock:"",
category_id:"",
image:null
}
}

onMounted(()=>{
loadCategories()
loadProducts()
})

const logout = ()=>{
localStorage.clear()
router.push("/login")
}
</script>

<style scoped>

/* SIDEBAR */
.sidebar{
width:220px;
padding:30px 18px;
display:flex;
flex-direction:column;
gap:10px;
background:rgba(0,0,0,0.4);
border-right:1px solid rgba(255,255,255,0.05);
}

.logo{
font-size:18px;
font-weight:600;
margin-bottom:20px;
opacity:0.8;
}

.nav-btn{
padding:10px 12px;
border-radius:8px;
text-align:left;
opacity:0.7;
transition:0.2s;
}
.nav-btn:hover{
background:rgba(255,255,255,0.05);
opacity:1;
}

.logout{
color:#f87171;
}

/* TOPBAR */
.topbar{
padding:18px 40px;
border-bottom:1px solid rgba(255,255,255,0.05);
}

.page-title{
font-size:22px;
font-weight:600;
text-transform:capitalize;
}

/* CONTENT */
.content{
padding:40px;
max-width:1100px;
}

/* CARD */
.card{
background:rgba(255,255,255,0.03);
padding:22px;
border-radius:14px;
border:1px solid rgba(255,255,255,0.05);
}

/* STAT */
.stat-card{
background:rgba(255,255,255,0.03);
padding:28px;
border-radius:14px;
border:1px solid rgba(255,255,255,0.05);
}
.stat-card h2{
font-size:32px;
margin-top:6px;
}

/* INPUT */
.input{
width:100%;
padding:10px 12px;
border-radius:8px;
background:rgba(255,255,255,0.05);
border:1px solid rgba(255,255,255,0.08);
}

/* BUTTON */
.btn-primary{
padding:9px 18px;
border-radius:8px;
background:white;
color:black;
font-weight:500;
}

.btn-secondary{
padding:9px 18px;
border-radius:8px;
background:rgba(255,255,255,0.08);
}

/* TABLE */
.table{
width:100%;
border-spacing:0 10px;
}
.table td,.table th{
padding:12px;
}

</style>
