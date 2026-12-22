/* Upload photos to assets/photos/ with the filenames specified in each folder README. */
const localPhotoExtensions = [".jpg",".jpeg",".png",".webp",".JPG",".JPEG",".PNG",".WEBP",".svg",".SVG"];
function probePhoto(src){
 return new Promise(resolve=>{
   const img=new Image();
   img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src=src;
 });
}
async function findPhoto(base){
 for(const ext of localPhotoExtensions){
  const img=await probePhoto(base+ext);
  if(img)return img;
 }
 return null;
}
document.querySelectorAll("[data-local-photo]").forEach(async target=>{
 const base=target.dataset.localPhoto;
 let picture=await findPhoto(base);
 if(target.classList.contains("event-photo")){
   if(!picture&&target.dataset.remotePhoto)picture=await probePhoto(target.dataset.remotePhoto);
   if(!picture){
     if(target.dataset.remotePhoto)target.querySelector(".event-art small").textContent="View source for image";
     return;
   }
   const img=target.querySelector("img");
   img.src=picture.src;
   img.classList.add("loaded");
   target.dataset.photo=picture.src;
   target.disabled=false;
 }else if(target.classList.contains("lab-logo")){
   if(!picture&&target.dataset.remotePhoto)picture=await probePhoto(target.dataset.remotePhoto);
   if(picture){picture.alt=target.dataset.logoAlt;target.replaceChildren(picture);target.classList.add("has-photo");}
 }else if(picture){
   picture.alt=target.classList.contains("portrait")?"Naw Safrin Sattar":"";
   target.replaceChildren(picture);
   target.classList.add("has-photo");
 }
});

