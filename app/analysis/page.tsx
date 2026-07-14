"use client";

import { useEffect, useRef, useState } from "react";
import { classifyImage } from "@/lib/classifyImage";
import { wasteData } from "@/lib/wasteData";
import { getTutorialSearch } from "@/lib/tutorial";
import ProfitCalculator from "@/components/ProfitCalculator";


export default function AnalysisPage() {

  const [image, setImage] = useState("");
  const [analysisData, setAnalysisData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const imgRef = useRef<HTMLImageElement | null>(null);



  useEffect(() => {

    const savedImage = localStorage.getItem("uploadedImage");

    if (savedImage) {
      setImage(savedImage);
    }

  }, []);





  const analyzeWaste = async () => {

    if (!imgRef.current) return;


    setLoading(true);
    setAnalysisData(null);


    try {

      const predictions = await classifyImage(imgRef.current);


      if (predictions.length > 0) {


        const detected =
          predictions[0].className.toLowerCase();



        let wasteInfo = wasteData.default;



        if (
          detected.includes("wine") ||
          detected.includes("glass")
        ) {

          wasteInfo = wasteData.glass;

        }

        else if (
          detected.includes("bottle") ||
          detected.includes("plastic")
        ) {

          wasteInfo = wasteData.bottle;

        }

        else if (
          detected.includes("paper") ||
          detected.includes("book") ||
          detected.includes("newspaper")
        ) {

          wasteInfo = wasteData.paper;

        }





        setAnalysisData({

          detected: predictions[0].className,

          confidence:
          (predictions[0].probability * 100).toFixed(1),


          tutorial:
          getTutorialSearch(
            predictions[0].className,
            wasteInfo.category
          ),


          ...wasteInfo

        });


      }


    } catch(error) {

      console.log(error);

    }


    setLoading(false);

  };






return (

<main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 p-10">


<div className="max-w-5xl mx-auto">


<h1 className="text-5xl font-bold text-center text-green-700 mb-10">
AI Waste Analysis ♻️
</h1>




{image && (

<div className="flex justify-center mb-10">

<img

ref={imgRef}

src={image}

alt="Waste"

className="w-80 h-80 object-cover rounded-3xl shadow-2xl"

/>

</div>

)}






<div className="flex justify-center">

<button

onClick={analyzeWaste}

className="bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-2xl text-lg font-bold shadow-lg"

>

Analyze with AI 🚀

</button>

</div>






{loading && (

<p className="text-center mt-8 text-xl text-green-700">

AI is analyzing...

</p>

)}








{analysisData && (

<div className="mt-12 space-y-8">





<Card>

<h2 className="title">
🔍 Detected Waste
</h2>


<p className="text-2xl font-bold mt-4">
{analysisData.detected}
</p>


<p className="text-gray-500 mt-2">
Confidence: {analysisData.confidence}%
</p>


<span className="inline-block mt-4 bg-green-100 text-green-700 px-5 py-2 rounded-full font-bold">

♻️ {analysisData.category}

</span>


</Card>








<Card>

<h2 className="title">
💡 Creative Reuse Ideas
</h2>


<div className="grid md:grid-cols-3 gap-5 mt-5">


{analysisData.creativeIdeas.map(
(idea:string,index:number)=>(

<div

key={index}

className="bg-green-50 p-5 rounded-2xl"

>

✨ {idea}

</div>

)

)}


</div>


</Card>









<Card>


<h2 className="title">
✨ Waste To Product Transformation
</h2>



<div className="grid md:grid-cols-3 gap-5 mt-5">


{analysisData.transformation?.map(
(item:any,index:number)=>(


<div

key={index}

className="bg-green-50 p-5 rounded-2xl"

>


<h3 className="font-bold text-green-700">

{item.name}

</h3>


<p className="mt-3 text-gray-600">

{item.description}

</p>


</div>


)

)}


</div>


</Card>









<Card>


<h2 className="title">
🚀 Business Opportunity
</h2>



<div className="grid md:grid-cols-2 gap-5 mt-5">


<Info title="Product" value={analysisData.business.product}/>

<Info title="Materials" value={analysisData.business.materials}/>

<Info title="Difficulty" value={analysisData.business.difficulty}/>

<Info title="Market" value={analysisData.business.market}/>

<Info title="Cost" value={analysisData.business.cost}/>

<Info title="Selling Price" value={analysisData.business.sellingPrice}/>

<Info title="Buyers" value={analysisData.business.buyers}/>


</div>


</Card>








{/* Profit Calculator */}

<ProfitCalculator

cost={analysisData.business.cost}

sellingPrice={analysisData.business.sellingPrice}

/>








<Card>


<h2 className="title">
🎥 AI Recommended Tutorials
</h2>


<p className="text-gray-600 mt-3 mb-5">

Learn how to convert this waste into useful products.

</p>



<a

href={analysisData.tutorial}

target="_blank"

className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold inline-block"

>

▶ Watch Tutorials

</a>


</Card>









<div className="bg-green-600 text-white rounded-3xl shadow-xl p-8">


<h2 className="text-3xl font-bold">
🌱 Environmental Impact
</h2>


<p className="mt-4 text-lg">

{analysisData.benefits}

</p>


</div>





</div>

)}



</div>

</main>

);

}







function Card({children}:any){

return (

<div className="bg-white rounded-3xl shadow-xl p-8">

{children}

</div>

);

}






function Info(
{
title,
value
}:{
title:string;
value:string;
}){

return (

<div className="bg-gray-50 p-5 rounded-2xl">

<p className="font-bold text-green-700">

{title}

</p>


<p className="mt-2 text-gray-700">

{value}

</p>


</div>

);

}