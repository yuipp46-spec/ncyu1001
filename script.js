
function addNotice() {

  // 取得輸入的資料
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;
  let photo = document.getElementById("photo");

  // 檢查有沒有輸入內容
  if (title == "" || content == "") {
    alert("請輸入標題和內容！");
    return;
  }

  // 建立公告
  let notice = document.createElement("div");
  notice.className = "notice";

  // 顯示標題
  let h3 = document.createElement("h3");
  h3.innerText = title;

  // 顯示日期
  let date = document.createElement("p");
  date.className = "date";
  date.innerText = new Date().toLocaleDateString();

  // 顯示內容
  let p = document.createElement("p");
  p.innerText = content;

  notice.appendChild(h3);
  notice.appendChild(date);
  notice.appendChild(p);

  // 如果有選擇照片
  if (photo.files.length > 0) {

    let img = document.createElement("img");
    img.src = URL.createObjectURL(photo.files[0]);

    notice.appendChild(img);
  }

  // 建立刪除按鈕
  let del = document.createElement("button");
  del.innerText = "刪除公告";
  del.className = "delete";

  del.onclick = function() {
    notice.remove();
  };

  notice.appendChild(del);

  // 將公告放到最上面
  let list = document.getElementById("list");
  list.prepend(notice);

  // 移除原本的提示
  let empty = document.getElementById("empty");

  if (empty != null) {
    empty.remove();
  }

  // 清空輸入欄位
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
  photo.value = "";

}
