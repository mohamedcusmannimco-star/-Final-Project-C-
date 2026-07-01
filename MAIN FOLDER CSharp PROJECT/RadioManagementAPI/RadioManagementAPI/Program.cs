var builder = WebApplication.CreateBuilder(args);

// ======================================
// Add Services
// ======================================

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();

builder.Services.AddSwaggerGen();


// ======================================
// ADD CORS
// ======================================

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact",
        policy =>
        {
            policy
                .AllowAnyOrigin()
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});


var app = builder.Build();


// ======================================
// Configure HTTP Request Pipeline
// ======================================

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();


// ======================================
// USE CORS
// ======================================

app.UseCors("AllowReact");


app.UseAuthorization();

app.MapControllers();

app.Run();