 const cl =console.log;
// const postcontainer =document.getElementById('postcontainer')

const setRating=(rating) =>{
	if (rating >=7){
		return ' badge-success '
	}else if (rating >=5 && rating< 7){
		return 'badge-warning'
	}else{
		return ' badge-success '
	}
}

let result=' '
movies.forEach(movie =>{
	result += ` <div class="col-md-4 ">
			       <div class="card badge-succes mb-4">
			<figure class="moviecard mb-0">
			
			
			<img src="${movie.poster}">
			
			
				

      <figcaption>
			 <div class="titleInfo">
			    <div class="row">
			        <div class="col-10">
			           <h2>${movie.title}</h2>
			               </div>
			                  <div class="col-2">
		              	<h3><span class="badge${setRating(movie.rating) }">${movie.rating}</h3>
			       </div>
			    </div>
			  </div>
			  
			  <div class="overview">
			  <h5>${movie.title}</h5>
			  <p> ${movie.overview} </p>
			  
			</figcaption>
		
		 </div>
	   </div>
		
	</div>
	</div>
	
			
			
			</body>
	</html>`
}) 

document.getElementById('postcontainer').innerHTML=result
// postcontainer.innerHTML =result;