<template>
  <div>
    <NuxtRouteAnnouncer />
    
    <!-- Bootstrap Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <NuxtLink class="navbar-brand" to="/">Wirralinter</NuxtLink>
        
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <NuxtLink class="nav-link" to="/">Home</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    
    <!-- Main Content -->
    <main class="container-fluid">
      <!-- Directly include content for now -->
      <div class="container mt-5">
        <div class="row">
          <div class="col-12">
            <h1 class="display-4 text-primary text-center mb-4">Welcome to Wirralinter</h1>
            
            <div class="alert alert-success" role="alert">
              <h4 class="alert-heading">Bootstrap is working!</h4>
              <p class="mb-0">If you can see this green alert box with proper styling, Bootstrap CSS is loaded correctly.</p>
            </div>
            
            <div class="row g-3 mt-4">
              <div class="col-md-4">
                <div class="card">
                  <div class="card-body">
                    <h5 class="card-title text-primary">Card 1</h5>
                    <p class="card-text">This is a Bootstrap card component.</p>
                    <a href="#" class="btn btn-primary">Primary Button</a>
                  </div>
                </div>
              </div>
              
              <div class="col-md-4">
                <div class="card">
                  <div class="card-body">
                    <h5 class="card-title text-success">Card 2</h5>
                    <p class="card-text">Another Bootstrap card component.</p>
                    <a href="#" class="btn btn-success">Success Button</a>
                  </div>
                </div>
              </div>
              
              <div class="col-md-4">
                <div class="card">
                  <div class="card-body">
                    <h5 class="card-title text-info">Card 3</h5>
                    <p class="card-text">Third Bootstrap card component.</p>
                    <a href="#" class="btn btn-info">Info Button</a>
                  </div>
                </div>
              </div>
            </div>
            
            <div class="mt-4">
              <button type="button" class="btn btn-primary btn-lg" data-bs-toggle="modal" data-bs-target="#testModal">
                Test Bootstrap Modal
              </button>
            </div>
          </div>
        </div>
        
        <!-- Bootstrap Modal -->
        <div class="modal fade" id="testModal" tabindex="-1">
          <div class="modal-dialog">
            <div class="modal-content">
              <div class="modal-header">
                <h5 class="modal-title">Bootstrap Modal Test</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
              </div>
              <div class="modal-body">
                <p>If this modal opens when you click the button, Bootstrap JavaScript is working correctly!</p>
              </div>
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                <button type="button" class="btn btn-primary">Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
    
    <!-- Bootstrap Footer -->
    <footer class="bg-light text-center py-3 mt-auto">
      <div class="container">
        <p class="mb-0 text-muted">&copy; 2025 Wirralinter</p>
      </div>
    </footer>
  </div>
</template>

<style>
html, body {
  height: 100%;
}

#__nuxt {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
