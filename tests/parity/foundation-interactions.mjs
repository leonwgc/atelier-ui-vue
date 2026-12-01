import assert from 'node:assert/strict';

const styles = {
  BlurFade: [{ delay: 90, duration: 800, blur: 8, offsetY: 24 }, '--at-blur-fade-blur', '8px'],
  FadeIn: [{ delay: 90, duration: 800 }, '--at-fade-in-delay', '90ms'],
  SlideIn: [{ direction: 'left', distance: 25 }, '--at-slide-in-x', '-25px'],
  ScaleIn: [{ startScale: 0.6 }, '--at-scale-in-start', '0.6'],
  FlipIn: [{ direction: 'x', duration: 350 }, '--at-flip-in-duration', '350ms'],
  Press: [{ duration: 120 }, '--at-press-duration', '120ms'],
  Glow: [{ color: 'red' }, '--at-glow-color', 'red'],
  HoverLift: [{ lift: 9 }, '--at-hover-lift-distance', '9px'],
  Pulse: [{ duration: 150 }, '--at-pulse-duration', '150ms'],
  Shake: [{ duration: 500, active: false }, '--at-shake-duration', '500ms'],
  Wobble: [{ duration: 500, active: false }, '--at-wobble-duration', '500ms'],
  Shimmer: [{ highlight: 'gold' }, '--at-shimmer-highlight', 'gold'],
  ScrollReveal: [{ once: false, direction: 'right', distance: 26 }, '--at-scroll-reveal-x', '26px'],
  BorderBeam: [{ paused: true, duration: 4 }, '--at-beam-duration', '4s'],
  Marquee: [{ direction: 'right', gradient: true, duration: 16 }, '--at-marquee-duration', '16s'],
};

export async function verifyFoundationInteraction(page, name) {
  const example = page.locator('#example');
  const root = example.locator(':scope > *').first();
  async function props(value) {
    await page.evaluate(async (detail) => {
      window.dispatchEvent(new CustomEvent('atelier:fixture', { detail }));
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }, value);
  }
  const style = styles[name];
  if (style) {
    await props(style[0]);
    assert.equal(
      await root.evaluate((el, key) => getComputedStyle(el).getPropertyValue(key).trim(), style[1]),
      style[2],
    );
    if (name === 'Marquee')
      assert.equal(await root.locator('[aria-hidden="true"]').evaluate((e) => e.inert), true);
    if (name === 'ScrollReveal')
      await page.waitForFunction(
        () => document.querySelector('.at-scroll-reveal').dataset.visible === 'true',
      );
    return;
  }
  switch (name) {
    case 'Form': {
      const input = example.getByRole('textbox');
      await example.getByRole('button').click();
      await example.getByRole('alert').waitFor();
      await input.fill('Sketchbook');
      await input.press('Enter');
      await example.locator('output').filter({ hasText: 'Sketchbook' }).waitFor();
      break;
    }
    case 'Locale':
      await example.getByText('English', { exact: true }).click();
      await example.getByText('No data', { exact: true }).waitFor();
      break;
    case 'ConfigProvider':
      await props({
        colorScheme: 'light',
        direction: 'rtl',
        theme: { primaryColor: '#246858' },
        locale: 'en-US',
      });
      assert.equal(await root.getAttribute('dir'), 'rtl');
      assert.equal(await root.getAttribute('lang'), 'en-US');
      assert.equal(
        await root.evaluate((el) => getComputedStyle(el).getPropertyValue('--at-color-primary').trim()),
        '#246858',
      );
      break;
    case 'Alert':
      await example.getByRole('button').click();
      assert.equal(await example.locator('.at-alert').count(), 0);
      break;
    case 'Tag':
      await props({ variant: 'danger' });
      await example.getByRole('button').click();
      assert.equal(await example.locator('.at-tag--danger').count(), 1);
      break;
    case 'Button':
    case 'ButtonLoading':
      await props({ loading: true, fullWidth: true, size: 'lg' });
      assert.equal(await example.getByRole('button').isDisabled(), true);
      assert.equal(await example.locator('.at-button--full.at-button--lg[aria-busy=true]').count(), 1);
      await props({ loading: false });
      assert.equal(await example.getByRole('button').isEnabled(), true);
      break;
    case 'Card':
      await props({ loading: true, bordered: false });
      await example.locator('.at-card--borderless [aria-busy=true]').waitFor();
      await props({ loading: false });
      await example.getByText('Notes and drawings').waitFor();
      break;
    case 'Icon':
      await props({ name: 'check', size: 32, title: 'Done' });
      assert.equal(await example.getByRole('img', { name: 'Done' }).getAttribute('width'), '32');
      break;
    case 'Avatar':
      await props({ name: 'Marie', src: 'data:image/png;base64,broken', alt: 'Marie' });
      await example.getByText('M', { exact: true }).waitFor();
      break;
    case 'Badge':
      await props({ count: 120, overflowCount: 99 });
      assert.equal(await example.locator('sup').textContent(), '99+');
      await props({ count: 0 });
      assert.equal(await example.locator('sup').count(), 0);
      break;
    case 'Result':
      await props({ status: 'error', title: 'Failed' });
      await example.locator('.at-result--error').getByText('Failed').waitFor();
      break;
    case 'Empty':
      await props({ description: 'No sketches' });
      await example.getByText('No sketches').waitFor();
      break;
    case 'Divider':
      await props({ orientation: 'vertical' });
      assert.equal(await root.getAttribute('aria-orientation'), 'vertical');
      break;
    case 'Progress':
      await props({ type: 'dashboard', percent: 150 });
      assert.equal(await root.getAttribute('aria-valuenow'), '100');
      assert.equal(await example.locator('.at-progress__ring').getAttribute('stroke-dasharray'), '75 100');
      break;
    case 'Skeleton':
      await props({ paragraph: { rows: 4 }, title: false });
      assert.equal(await example.locator('.at-skeleton__paragraph span').count(), 4);
      break;
    case 'Spin':
      await props({ spinning: false });
      assert.equal(await example.getByRole('status').count(), 0);
      break;
    case 'FlipCard':
      await props({ flipped: true, direction: 'vertical' });
      assert.equal(await example.locator('.at-flip-card__face--front').evaluate((el) => el.inert), true);
      assert.equal(await example.locator('.at-flip-card__face--back').evaluate((el) => el.inert), false);
      break;
    case 'Expand':
      await props({ open: false });
      assert.equal(await example.locator('.at-expand__inner').evaluate((el) => el.inert), true);
      break;
    case 'Confetti':
      await props({ count: 8, duration: 250 });
      assert.equal(await example.locator('.at-confetti__particle').count(), 8);
      await props({ active: false });
      assert.equal(await example.locator('.at-confetti__particle').count(), 0);
      break;
    case 'Stagger':
      await props({ staggerDelay: 75 });
      assert.equal(
        await example
          .locator('.at-stagger__item')
          .nth(1)
          .evaluate((el) => el.style.getPropertyValue('--at-stagger-delay')),
        '75ms',
      );
      break;
    case 'AnimatedList':
      await props({ items: ['A', 'B'], duration: 310 });
      assert.equal(await example.getByRole('listitem').count(), 2);
      break;
    case 'Transition':
      await props({ in: false, unmountOnExit: false });
      await example.locator('.at-transition--exited').waitFor({ state: 'attached' });
      await props({ in: true });
      await example.locator('.at-transition--entered').waitFor();
      break;
    case 'TransitionGroup':
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await example.getByRole('button', { name: 'Remove' }).click();
      await example.locator('.at-transition--exiting').getByText('Leaving canvas').waitFor();
      await example.locator('output').filter({ hasText: '1' }).waitFor();
      await example.getByRole('button', { name: 'Restore' }).click();
      await example.locator('.at-transition--entered').getByText('Canvas', { exact: true }).waitFor();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      break;
    case 'NumberTicker':
      await props({ value: 60, prefix: '', suffix: '%', duration: 0, decimals: 1 });
      await example.getByText('60.0%', { exact: true }).waitFor();
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await props({
        value: 75,
        startValue: 10,
        prefix: '',
        suffix: '%',
        decimals: 0,
        delay: 80,
        duration: 120,
      });
      await example.getByText('10%', { exact: true }).waitFor();
      await example.getByText('75%', { exact: true }).waitFor();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      break;
    case 'TypingAnimation':
      await props({ words: ['Sketchbook'], cursor: false });
      await example.getByText('Sketchbook', { exact: true }).waitFor();
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await props({ words: ['A', 'OK'], typeSpeed: 5, deleteSpeed: 5, pauseDuration: 8, loop: false });
      await example.getByText('OK', { exact: true }).waitFor();
      await page.emulateMedia({ reducedMotion: 'reduce' });
      break;
  }
}
