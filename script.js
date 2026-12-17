let title = document.getElementById("title");
let content = document.getElementById("content");
let submit = document.getElementById("submit");
let photo = document.getElementById("photo");
let preview = document.getElementById("preview");
let list = document.getElementById("list");

// 選擇照片後顯示預覽
photo.addEventListener("change", function () {
	preview.innerHTML = "";

	let file = photo.files[0];

	if (file) {
		let img = document.createElement("img");
		img.src = URL.createObjectURL(file);
		preview.appendChild(img);
	}
});

// 按下發布按鈕
submit.addEventListener("click", function () {
	let t = title.value;
	let c = content.value;
	let file = photo.files[0];

	// 檢查是否輸入內容
	if (t == "" || c == "") {
		alert("請輸入情報標題和內容！");
		return;
	}

	// 建立情報卡片
	let notice = document.createElement("div");
	notice.className = "notice";

	// 建立標題
	let h3 = document.createElement("h3");
	h3.textContent = t;

	// 建立日期
	let date = document.createElement("p");
	date.className = "date";
	date.textContent = new Date().toLocaleDateString("zh-TW");

	// 建立內容
	let p = document.createElement("p");
	p.textContent = c;

	// 加入卡片
	notice.appendChild(h3);
	notice.appendChild(date);
	notice.appendChild(p);

	// 如果有選擇照片
	if (file) {
		let img = document.createElement("img");
		img.src = URL.createObjectURL(file);
		notice.appendChild(img);
	}

	// 建立刪除按鈕
	let del = document.createElement("button");
	del.textContent = "刪除情報";
	del.className = "delete-btn";

	del.addEventListener("click", function () {
		notice.remove();
	});

	notice.appendChild(del);

	// 新情報放在最上方
	list.prepend(notice);

	// 移除空白提示
	let empty = document.getElementById("empty");

	if (empty) {
		empty.remove();
	}

	// 清空輸入欄位
	title.value = "";
	content.value = "";
	photo.value = "";
	preview.innerHTML = "";
});