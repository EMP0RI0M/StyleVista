use reqwest;
use tokio;
use std::time::Instant;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let urls = vec![
        "https://www.amazon.com/dp/B08F2VFRKJ",
        "https://www.amazon.com/dp/B073X7DNCJ",
        "https://www.amazon.com/dp/B07N8D6V2H",
        "https://www.amazon.com/dp/B089WGK958",
        "https://www.amazon.com/dp/B07JQ4R4X8"
    ];
    
    let client = reqwest::Client::builder()
        .user_agent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36")
        .build()?;

    let mut successful = 0;
    let mut blocked = 0;
    let mut total_ms = 0;

    for url in urls {
        let start = Instant::now();
        let res = client.get(url).send().await?;
        let duration = start.elapsed().as_millis();
        let status = res.status();
        let text = res.text().await?;
        
        let is_blocked = text.contains("api/services/captcha") || status != 200 || text.contains("Type the characters you see in this image");
        
        if is_blocked {
            blocked += 1;
            println!("Blocked/CAPTCHA for URL: {}", url);
        } else {
            successful += 1;
            println!("Success ({}ms) for URL: {} - HTML Size: {} bytes", duration, url, text.len());
        }
        total_ms += duration;
    }
    
    println!("--- SUMMARY ---");
    println!("Pages attempted: 5");
    println!("Pages successful: {}", successful);
    println!("Pages blocked: {}", blocked);
    println!("Average latency: {}ms", total_ms / 5);

    Ok(())
}
