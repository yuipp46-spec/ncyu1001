
function addNotice() {

  // 取得輸入的資料
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;
  let photo = document.getElementById("photo");

  // 檢查是否有輸入
  if (title == "" || content == "") {
    alert("請輸入標題和內容！");
    return;
  }

  // 建立公告
  let notice = document.createElement("div");
  notice.className = "notice";

  // 建立標題
  let h3 = document.createElement("h3");
  h3.innerText = title;

  // 建立日期
  let date = document.createElement("p");
  date.className = "date";
  date.innerText = new Date().toLocaleDateString();

  // 建立內容
  let p = document.createElement("p");
  p.innerText = content;

  notice.appendChild(h3);
  notice.appendChild(date);
  notice.appendChild(p);

  // 顯示照片
  if (photo.files.length > 0) {
    let img = document.createElement("img");
    img.src = URL.createObjectURL(photo.files[0]);
    notice.appendChild(img);
  }

  // 建立刪除按鈕
  let del = document.createElement("button");
  del.innerText = "刪除公告";

  del.onclick = function() {
    notice.remove();
  };

  notice.appendChild(del);

  // 顯示公告
  let list = document.getElementById("list");
  list.prepend(notice);

  // 移除空白提示
  let empty = document.getElementById("empty");

  if (empty != null) {
    empty.remove();
  }

  // 清空輸入欄位
  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
  photo.value = "";

}
