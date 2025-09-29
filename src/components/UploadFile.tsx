import axios from 'axios'
import React, { useState } from 'react'

export default function UploadFile() {
    const [file,setFile]=useState<null>(null)
    const [imgUrl,setImgUrl]=useState<string>("")
     const [isUploading, setIsUploading] = useState<boolean>(false)
    const handleChangeFile=(e:React.ChangeEvent<HTMLInputElement>)=>{
  

        setFile(e.target.files[0])
        
    }
    const handleUpload=async ()=>{
        if(!file){
            alert("vui lòng chọn file")
            return
        }
        const formData=new FormData()
        formData.append("file",file)
        formData.append("upload_preset","re_upload")
        formData.append("cloud_name","dkvfxchps")
        try {
            setIsUploading(true)
            const response=await axios.post("https://api.cloudinary.com/v1_1/dkvfxchps/image/upload",formData)
           if(response.status===200){
            setImgUrl(response.data.secure_url)
           }
            console.log(response)
            
        } 
        
        catch (error) {
            console.log(error);
            
        }finally{
            setIsUploading(false)
        }
    }
    

  return (
    <>
    {isUploading&& <div className='loader'> đang tải ảnh</div>}
    
        <h2>ảnh upload</h2>
        <img height={200} width={200} src={imgUrl} alt="" />
        <input onChange={handleChangeFile} type="file" />
        <button onClick={handleUpload}>upload</button>
    </>
  )
}
