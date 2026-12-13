import { test, expect } from '@playwright/test';
import { describe } from 'node:test';




describe('select the element filters', () => {

  test('add a todo on the Playwright TodoMVC demo', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill('Buy milk');
    await newTodo.press('Enter');
    await expect(page.getByTestId('todo-title')).toHaveText(['Buy milk']);
    await expect(page.getByTestId('todo-count')).toContainText('1 item left');
  });
  test('toggle the first todo', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill('Buy milk');
    await newTodo.press('Enter');
    //const todoTitle = page.getByTestId('todo-title');
    const item = page.getByTestId('todo-item');
    const toggle = item.getByRole('checkbox', { name: 'Toggle Todo' });
    await expect(toggle).not.toBeChecked();
    await expect(item).toHaveText('Buy milk');
    await toggle.click();
    await expect(page.getByTestId('todo-count')).toContainText('0 items left');
  });
  
  test('all', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    await page.getByPlaceholder('What needs to be done?').fill('Buy milk');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
    await page.getByRole('link', { name: 'All' }).click();
    const items = page.locator('.filters li');
    await expect(items).toHaveCount(3);
    await page.getByRole('link', { name: 'All' }).click();
    await expect(page.getByTestId('todo-title')).toHaveCount(1);
  });

  test('active', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    await page.getByPlaceholder('What needs to be done?').fill('Buy milk');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(page.getByTestId('todo-title')).toHaveCount(1);
  });

  test('completed', async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    await page.getByPlaceholder('What needs to be done?').fill('Buy milk');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(page.getByTestId('todo-title')).toHaveCount(0);
  });
});