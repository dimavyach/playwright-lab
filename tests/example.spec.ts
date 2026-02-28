import { test, expect } from '@playwright/test';

test.describe('Лабораторна робота: UI автотести', () => {

  // Тест 1: Логін (Form Authentication)
  test('Успішна авторизація', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login'); // відкриття сторінки
    await page.fill('#username', 'tomsmith'); //
    await page.fill('#password', 'SuperSecretPassword!'); 
    await page.click('button[type="submit"]'); 
    
    
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
  });

  // Тест 2: Чекбокси (Checkboxes)
  test('Вибір чекбоксу', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/checkboxes');
    const firstCheckbox = page.locator('input[type="checkbox"]').nth(0);
    
    await firstCheckbox.check();
    await expect(firstCheckbox).toBeChecked(); 
  });

  // Тест 3: Випадний список (Dropdown)
  test('Вибір елемента з Dropdown', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/dropdown');
    
    await page.selectOption('#dropdown', '1'); 
    await expect(page.locator('#dropdown')).toHaveValue('1'); 
  });

  // Тест 4: Додавання та видалення елементів
  test('Додавання та видалення кнопки', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/add_remove_elements/');
    
    await page.click('button[onclick="addElement()"]');
    const deleteButton = page.locator('.added-manually'); 
    await expect(deleteButton).toBeVisible();
    
    await deleteButton.click();
    await expect(deleteButton).toBeHidden();
  });

  // Тест 5: JavaScript Alerts
  test('Прийняття JS Alert', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    
    page.on('dialog', dialog => dialog.accept()); 
    
    await page.click('button[onclick="jsAlert()"]'); // дія
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert'); // перевірка
  });

});