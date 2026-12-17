const ui=window.doanUI, config=window.DOAN_FIREBASE_CONFIG;
if(config?.apiKey && config?.projectId){
  try {
    const base='https://www.gstatic.com/firebasejs/12.19.0/';
    const [{initializeApp},A,F]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
    const app=initializeApp(config),auth=A.getAuth(app),db=F.getFirestore(app),ref=F.doc(db,'genealogy','doan');
    let roleStop=()=>{},roleEpoch=0;
    F.onSnapshot(ref,{includeMetadataChanges:true},snap=>{
      try{const d=snap.exists()?snap.data():{members:[],revision:0};ui.applyCloud(d.members,d.revision,!snap.metadata.fromCache);ui.cloudState(snap.metadata.fromCache?'Đang chờ kết nối máy chủ · Tạm khóa chỉnh sửa':'Đã kết nối Firebase · Dữ liệu dùng chung',snap.metadata.fromCache?'problem':'ok');}
      catch(e){ui.setReady(false);ui.cloudState('Dữ liệu không hợp lệ: '+e.message,'problem');}
    },e=>{ui.setReady(false);ui.cloudState('Không đọc được Firebase: '+e.code,'problem');});
    A.onAuthStateChanged(auth,user=>{
      roleStop();const epoch=++roleEpoch;ui.setAdmin(false,user);
      if(!user)return;
      roleStop=F.onSnapshot(F.doc(db,'admins',user.uid),{includeMetadataChanges:true},s=>{
        if(epoch!==roleEpoch)return;ui.setAdmin(s.exists()&&!s.metadata.fromCache,user);
      },()=>{if(epoch===roleEpoch)ui.setAdmin(false,user);});
    });
    window.doanCloud={
      async login(email,password){try{await A.signInWithEmailAndPassword(auth,email,password);}catch(e){throw Error('Đăng nhập thất bại. Kiểm tra email, mật khẩu và cấu hình Firebase.');}},
      logout:()=>A.signOut(auth),
      async save(members,expected){
        if(!auth.currentUser)throw Error('Vui lòng đăng nhập.');
        if(new TextEncoder().encode(JSON.stringify(members)).length>650000)throw Error('Dữ liệu quá lớn cho bản này. Hãy sao lưu và chuyển sang cấu trúc lưu từng hồ sơ.');
        return F.runTransaction(db,async tx=>{
          const s=await tx.get(ref),current=s.exists()?s.data().revision:0;
          if(current!==expected)throw Error('Gia phả vừa thay đổi ở thiết bị khác. Mở lại hồ sơ trước khi lưu.');
          tx.set(ref,{members,revision:current+1,updatedAt:F.serverTimestamp()});return current+1;
        });
      }
    };
  }catch(e){ui.setReady(false);ui.cloudState('Không khởi tạo được Firebase: '+e.message,'problem');}
}
