<script setup>

</script>

<template>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 min-h-screen
        border-40 border-black"
        id=""
        name=""
    >
        <!-- Header -->
        <header class="headerBox col-span-1 
            justify-between items-center sticky top-0 z-50
            md:col-span-2 
            lg:col-span-3"
        >
            <!-- Header Component -->
            <Header />
        </header>

        <!--Main Content Area-->
        <main class="main_page col-span-1 rounded-xl border-4 border-blac m-4 p-4
            md:col-span-1
            lg:col-span-2"
            id=""
            name=""
        >
            <!-- Content to be injected here -->
            <slot />
        </main>

        <!--Aside Panel-->
        <aside class="side_panel col-span-1 border-8 border-black rounded-xl py-4 px-4 m-4 p-4
            md:col-span-2
            lg:col-span-1"
        >
            <slot name="aside">
              <SidePanel />
            </slot>
        </aside>

        <!--PAGE Footer-->
        <footer class="footerBox col-span-1
            md:col-span-2
            lg:col-span-3"
        >
            <slot name="footer">
              <Footer />
            </slot>
        </footer>
    </div>
</template>