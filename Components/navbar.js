export function navbar()
{
  const isLoggedIn= localStorage.getItem("isLoggedIn")==null ? false : JSON.parse(localStorage.getItem("isLoggedIn"));
    return ` <!-- ========== HEADER ========== -->
    <header class="flex flex-wrap  lg:justify-start lg:flex-nowrap z-50 w-full py-7">
      <nav class="relative max-w-7xl w-full flex flex-wrap lg:grid lg:grid-cols-12 basis-full items-center px-4 md:px-6 lg:px-8 mx-auto">
        <div class="lg:col-span-3 flex items-center">
          <!-- Logo -->
          
          <a class="flex-none rounded-xl text-xl inline-block font-semibold focus:outline-hidden focus:opacity-80" href="" aria-label="Preline">
          <img src="image.png" width="120px" height="auto"  style="border-radius:100px"/>
          </a>
          <!-- End Logo -->
    
          <div class="ms-1 sm:ms-2">
          
          </div>
        </div>
       
          <div class="flex items-center gap-x-1 lg:gap-x-2 ms-auto py-1 lg:ps-6 lg:order-3 lg:col-span-3">
          
          <a href="login-admin.html" class="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium text-nowrap rounded-xl border border-transparent bg-lime-400 text-white hover:bg-lime-500 focus:outline-hidden focus:bg-green-500 transition disabled:opacity-50 disabled:pointer-events-none">
            <i class="fa-solid fa-user-tie font-bold"></i>
          </a>
     
  
          <div class="lg:hidden">
            <button type="button" class="hs-collapse-toggle size-9.5 flex justify-center items-center text-sm font-semibold rounded-xl border border-gray-200 text-black hover:bg-lime-400 focus:outline-hidden focus:bg-black disabled:opacity-50 disabled:pointer-events-none dark:blackdark:border-neutral-700 dark:hover:bg-green=500 dark:focus:bg-lime-400" id="hs-navbar-hcail-collapse" aria-expanded="false" aria-controls="hs-navbar-hcail" aria-label="Toggle navigation" data-hs-collapse="#hs-navbar-hcail">
              <svg class="hs-collapse-open:hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
              <svg class="hs-collapse-open:block hidden shrink-0 size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          </div>
        </div>
    
      
        <!-- Collapse -->
        <div id="hs-navbar-hcail" class="hs-collapse hidden overflow-hidden transition-all duration-300 basis-full grow lg:block lg:w-auto lg:basis-auto lg:order-2 lg:col-span-6" aria-labelledby="hs-navbar-hcail-collapse">
          <div class="flex flex-col gap-y-4 gap-x-0 mt-5 lg:flex-row lg:justify-center lg:items-center lg:gap-y-0 lg:gap-x-7 lg:mt-0">
            <div>
              <a class="relative inline-block text-black focus:outline-hidden before:absolute before:bottom-0.5 before:start-0 before:-z-1 before:w-full before:h-1 before:bg-lime-400 " href="index.html" aria-current="page" id="change">Dyqani</a>
            </div>
            ${
              !isLoggedIn ?   `<div>
              <a class="inline-block text-[#1E2A38]" href="" id="change1">Sherbimet</a>
            </div>
            <div>
              <a class="inline-block  text-[#1E2A38]" href="#" id="change2">Rreth Nesh</a>
            </div>
            <div>
              <a class="inline-block text-[#1E2A38]" href="#" id="change3">Kontakti</a>
            </div> 
             <div class="flex items-center gap-x-1 lg:gap-x-2 ms-auto py-1 lg:ps-6 lg:order-3 lg:col-span-3">
          <a href="register.html" class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium text-nowrap rounded-xl bg-white border border-gray-200 text-white hover:bg-black disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700  " id="change">
            Krijo nje llogarie
          </a>
          <a href="login.html" class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium text-nowrap rounded-xl border border-transparent bg-lime-400 text-white hover:bg-lime-500 focus:outline-hidden focus:bg-green-500 transition disabled:opacity-50 disabled:pointer-events-none" id="change">
            Kycu
          </a>
    
         
        </div>
            ` :  ` <div>
              <a class="inline-block text-[#1E2A38]" href="paneli.html" id="change4">Paneli</a>
            </div>
             <div>
              <a class="inline-block text-[#1E2A38]" href="index.html" id="paneli" >Dil</a>
            </div> `
            
            }
           
          </div>
        </div>
        <!-- End Collapse -->
      </nav>
    </header>
    <!-- ========== END HEADER ========== --> 
    `
}