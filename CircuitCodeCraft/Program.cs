using System.Security.Cryptography.X509Certificates;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();

// A production certificate comes from user-secrets or environment variables.
// With no path configured, Development uses the ASP.NET Core development certificate.
var certificatePath = builder.Configuration["Kestrel:Certificates:Default:Path"];
if (!string.IsNullOrWhiteSpace(certificatePath))
{
    var certificatePassword = builder.Configuration["Kestrel:Certificates:Default:Password"];
    builder.WebHost.ConfigureKestrel(options =>
    {
        options.ConfigureHttpsDefaults(httpsOptions =>
        {
            httpsOptions.ServerCertificate = new X509Certificate2(
                certificatePath,
                certificatePassword,
                X509KeyStorageFlags.EphemeralKeySet);
        });
    });
}

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller}/{action=Index}/{id?}");

app.MapFallbackToFile("index.html");

app.Run();
