<script setup>

</script>

<template>
    <div class="flex flex-col min-h-screen">
        <header class="headerBox col-span-1 
            justify-between items-center sticky top-0 z-50
            md:col-span-2 
            lg:col-span-3"
        >
            <Header />
        </header>
        
        <main class="">
            <slot />
        </main>
    
        <footer class="footerBox col-span-1
                md:col-span-2
                lg:col-span-3"
            >
            <slot name="footer">
                <Footer/>
            </slot>
        </footer>
    </div>
</template>