            //Select elements
            const galleryItems = document.querySelectorAll('.gallery-item img');
            const lightbox = document.getElementById('lightBox');
            const lightboxImage = document.querySelector('.lightBox-image');
            const closeBtn = document.querySelector('.close');
            const prevBtn = document.querySelector('.prev');
            const nextBtn = document.querySelector('.next');
            const filterBtns = document.querySelectorAll('filter-btn');

            let currentIndex = 0;
            let images = Array.from(galleryItems);

            //Function to update images list based on visible items
            function updateImagesList(){
                images = Array.from(document.querySelectorAll('.gallery-item'))
                .filter(item=>!item.classList.contains('hide'))
                .map(item=>item.querySelector('img'));
            }

            //Open lightbox
            function openLightBox(index){
                updateImagesList();//make sure list is fresh
                    currentIndex = index;
                    showImage();
                    lightbox.style.display = 'flex';
                    document.body.style.overflow = 'hidden';//prevent scroll in background
            }

            //Show image in lightbox
            function showImage(){
                lightboxImage.src = images[currentIndex].src;
            }

            //Navigation
            function nextImage(){
                currentIndex = (currentIndex+1)%images.length;
                showImage();
            }
            function prevImage(){
                currentIndex = (currentIndex-1+images.length)%images.length;
                showImage();
            }

            nextBtn.addEventListener('click',nextImage);
            prevBtn.addEventListener('click',prevImage);

            //Close lightbox
            function closeLightbox(){
                lightbox.style.display = 'none';
                document.body.style.overflow ='auto';
            }
            closeBtn.addEventListener('click',closeLightbox);

            //Keyboard navigation 
            document.addEventListener('keydown',(e)=>{
                if(lightbox,style.display ==='flex'){
                    if(e.key === 'ArrowLight') nextImage();
                    if(e.key === 'ArrowLeft') prevImage();
                    if(e.key === 'Escape') closeLightbox();
                }
            });

            //Filter functionality with fade animation
            filterBtns.forEach(btn=>{
                btn.addEventListener('click',()=>{
                    document.querySelector('.filter-btn.active').classList.remove('active');
                    btn.classList.add('active');

                    const category = btn.getAttribute('data-category');

                    document.querySelectorAll('.gallery-item').forEach(item=>{
                        if(category ==='all' || item.getAttribute('data-category') === category){
                            item.classList.remove('hide');
                        }
                        else{
                            item.classList.add('hide');
                        }
                    });

            //Refresh image list after filter change
            setTimeout(updateImagesList,400); //matches CSS transition
        });
    });

    //Attach click events to gallery images
    galleryItems.forEach((img)=>{
        img.addEventListener('click',()=>{
            //Find position in filtered list
            const visibleImages = Array.from(document.querySelectorAll('.gallery-item'))
            .filter(item=>!item,classList.contains('hide'))
            .map(item=>item.querySelector('img'));
            const visibleIndex = visibleImages.indexOf(img);
            openLightBox(visibleIndex);
        });
    });