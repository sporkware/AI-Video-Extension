import os
from playwright.sync_api import sync_playwright

def run(playwright):
    extension_path = os.path.abspath('.')
    user_data_dir = '/tmp/test-user-data-dir'

    context = playwright.chromium.launch_persistent_context(
        user_data_dir,
        headless=False,  # Run in headed mode to see the extension icon
        args=[
            f"--disable-extensions-except={extension_path}",
            f"--load-extension={extension_path}",
        ],
    )

    page = context.new_page()
    page.goto("https://www.google.com")

    # It's not straightforward to programmatically open the extension popup.
    # For verification, we'll take a screenshot of the browser window
    # with the extension loaded. The user can manually inspect the icon.
    screenshot_path = "jules-scratch/verification/verification.png"
    page.screenshot(path=screenshot_path)
    print(f"Screenshot saved to {screenshot_path}")

    context.close()

with sync_playwright() as playwright:
    run(playwright)
