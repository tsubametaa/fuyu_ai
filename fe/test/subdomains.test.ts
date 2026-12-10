import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAuthLoginUrl,
  buildSitePath,
  buildSiteUrl,
  normalizeSitePathname,
  resolveCanonicalRedirect,
  resolveSafePostLoginTarget,
  resolveSiteFromHostname,
  resolveSubdomainPathname,
} from '../src/lib/shared/config/subdomains.ts';

describe('subdomain routing config', () => {
  it('resolves production and local subdomain hostnames including auth', () => {
    assert.equal(resolveSiteFromHostname('ai.utaaa.io'), 'home');
    assert.equal(resolveSiteFromHostname('chat.utaaa.io'), 'chat');
    assert.equal(resolveSiteFromHostname('admin.utaaa.io'), null);
    assert.equal(resolveSiteFromHostname('auth.utaaa.io'), null);
    assert.equal(resolveSiteFromHostname('fuwa.ai.id'), 'home');
    assert.equal(resolveSiteFromHostname('www.fuwa.ai.id'), 'home');
    assert.equal(resolveSiteFromHostname('chat.fuwa.ai.id'), 'chat');
    assert.equal(resolveSiteFromHostname('admin.fuwa.ai.id'), 'admin');
    assert.equal(resolveSiteFromHostname('auth.fuwa.ai.id'), 'auth');
    assert.equal(resolveSiteFromHostname('fuwa.localhost'), 'home');
    assert.equal(resolveSiteFromHostname('chat.fuwa.localhost'), 'chat');
    assert.equal(resolveSiteFromHostname('admin.fuwa.localhost'), 'admin');
    assert.equal(resolveSiteFromHostname('auth.fuwa.localhost'), 'auth');
    assert.equal(resolveSiteFromHostname('localhost'), null);
    assert.equal(resolveSiteFromHostname('127.0.0.1'), null);
  });

  it('reroutes root and nested paths per subdomain without mutating assets or api', () => {
    assert.equal(
      resolveSubdomainPathname(new URL('https://fuwa.ai.id/')),
      '/home',
    );
    assert.equal(
      resolveSubdomainPathname(new URL('https://auth.fuwa.ai.id/')),
      '/login',
    );
    assert.equal(
      resolveSubdomainPathname(new URL('https://chat.fuwa.ai.id/')),
      '/chat',
    );
    assert.equal(
      resolveSubdomainPathname(new URL('https://chat.fuwa.ai.id/chat/room-1')),
      undefined,
    );
    assert.equal(
      resolveSubdomainPathname(new URL('https://admin.fuwa.ai.id/')),
      '/admin',
    );
    assert.equal(
      resolveSubdomainPathname(new URL('https://admin.fuwa.ai.id/materi')),
      '/admin/materi',
    );
    assert.equal(
      resolveSubdomainPathname(new URL('https://auth.fuwa.ai.id/api/v1/health')),
      undefined,
    );
    assert.equal(
      resolveSubdomainPathname(new URL('https://admin.fuwa.ai.id/favicon.svg')),
      undefined,
    );
    assert.equal(
      resolveSubdomainPathname(new URL('http://localhost:1234/')),
      '/home',
    );
    assert.equal(
      resolveSubdomainPathname(new URL('https://ai.utaaa.io/auth')),
      '/login',
    );
    assert.equal(
      resolveSubdomainPathname(new URL('https://ai.utaaa.io/admin/materi')),
      undefined,
    );
  });

  it('redirects cross-domain routes and /login to canonical subdomain hosts', () => {
    assert.equal(
      resolveCanonicalRedirect(new URL('https://ai.utaaa.io/auth')),
      null,
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://ai.utaaa.io/login?expired=true')),
      '/auth?expired=true',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://ai.utaaa.io/admin/materi')),
      null,
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://chat.utaaa.io/login?expired=true')),
      'https://ai.utaaa.io/auth?expired=true&next=https%3A%2F%2Fchat.utaaa.io%2F',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://chat.utaaa.io/admin/materi')),
      'https://ai.utaaa.io/admin/materi',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://fuwa.ai.id/')),
      null,
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://auth.fuwa.ai.id/')),
      null,
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://auth.fuwa.ai.id/login?expired=true')),
      '/?expired=true',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://auth.fuwa.ai.id/chat/demo-1')),
      'https://chat.fuwa.ai.id/chat/demo-1',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://fuwa.ai.id/home')),
      '/',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://fuwa.ai.id/chat')),
      'https://chat.fuwa.ai.id/',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://fuwa.ai.id/login')),
      'https://auth.fuwa.ai.id/?next=https%3A%2F%2Fchat.fuwa.ai.id%2F',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://chat.fuwa.ai.id/login?expired=true')),
      'https://auth.fuwa.ai.id/?expired=true&next=https%3A%2F%2Fchat.fuwa.ai.id%2F',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://admin.fuwa.ai.id/login')),
      'https://auth.fuwa.ai.id/?next=https%3A%2F%2Fadmin.fuwa.ai.id%2F',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://chat.fuwa.ai.id/admin/materi')),
      'https://admin.fuwa.ai.id/materi',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('https://admin.fuwa.ai.id/admin/audit')),
      '/audit',
    );
    assert.equal(
      resolveCanonicalRedirect(new URL('http://localhost:1234/login')),
      null,
    );
  });

  it('builds cross-site and auth login URLs for subdomain and localhost modes', () => {
    const utaaaHome = new URL('https://ai.utaaa.io/');
    assert.equal(buildSiteUrl('home', utaaaHome), 'https://ai.utaaa.io/');
    assert.equal(buildSiteUrl('chat', utaaaHome), 'https://chat.utaaa.io/');
    assert.equal(buildSiteUrl('admin', utaaaHome), 'https://ai.utaaa.io/admin');
    assert.equal(buildSiteUrl('auth', utaaaHome), 'https://ai.utaaa.io/auth');
    assert.equal(
      buildAuthLoginUrl(new URL('https://chat.utaaa.io/chat/room-1'), '/chat/room-1'),
      'https://ai.utaaa.io/auth?next=https%3A%2F%2Fchat.utaaa.io%2Fchat%2Froom-1',
    );

    const prodHome = new URL('https://fuwa.ai.id/');
    assert.equal(buildSiteUrl('chat', prodHome), 'https://chat.fuwa.ai.id/');
    assert.equal(buildSiteUrl('admin', prodHome), 'https://admin.fuwa.ai.id/');
    assert.equal(buildSiteUrl('auth', prodHome), 'https://auth.fuwa.ai.id/');
    assert.equal(
      buildAuthLoginUrl(prodHome, 'https://admin.fuwa.ai.id/materi'),
      'https://auth.fuwa.ai.id/?next=https%3A%2F%2Fadmin.fuwa.ai.id%2Fmateri',
    );

    const localSub = new URL('http://chat.fuwa.localhost:1234/');
    assert.equal(
      buildSiteUrl('auth', localSub),
      'http://auth.fuwa.localhost:1234/',
    );

    const plainLocal = new URL('http://localhost:1234/');
    assert.equal(buildSiteUrl('chat', plainLocal), '/chat');
    assert.equal(buildSiteUrl('auth', plainLocal), '/login');
    assert.equal(
      buildAuthLoginUrl(plainLocal, '/admin/materi'),
      '/login?next=%2Fadmin%2Fmateri',
    );

    assert.equal(
      buildSitePath('admin', new URL('https://admin.fuwa.ai.id/'), '/materi'),
      '/materi',
    );
    assert.equal(
      buildSitePath('admin', plainLocal, '/materi'),
      '/admin/materi',
    );
    assert.equal(normalizeSitePathname('admin', '/admin/materi'), '/materi');
  });

  it('validates post-login redirect targets with strict domain allowlist and role rules', () => {
    // Guru/teacher goes directly to admin dashboard even when next points to chat
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('https://ai.utaaa.io/auth?next=https%3A%2F%2Fchat.utaaa.io%2F'),
        'teacher',
      ),
      'https://ai.utaaa.io/admin',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('https://ai.utaaa.io/auth?next=https%3A%2F%2Fai.utaaa.io%2Fadmin%2Fmateri'),
        'teacher',
      ),
      'https://ai.utaaa.io/admin/materi',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('https://ai.utaaa.io/auth?next=https%3A%2F%2Fai.utaaa.io%2Fadmin%2Fmateri'),
        'student',
      ),
      'https://chat.utaaa.io/',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('http://localhost:1234/login?next=%2Fchat'),
        'guru',
      ),
      '/admin',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('https://auth.fuwa.ai.id/?next=https%3A%2F%2Fadmin.fuwa.ai.id%2Fmateri'),
        'teacher',
      ),
      'https://admin.fuwa.ai.id/materi',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('http://localhost:1234/login?next=/admin/materi'),
        'guru',
      ),
      '/admin/materi',
    );

    // Student cannot be redirected to admin even if next points to /admin
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('https://auth.fuwa.ai.id/?next=https%3A%2F%2Fadmin.fuwa.ai.id%2Fmateri'),
        'student',
      ),
      'https://chat.fuwa.ai.id/',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('http://localhost:1234/login?next=/admin/materi'),
        'student',
      ),
      '/chat',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('https://auth.fuwa.ai.id/?next=https%3A%2F%2Fevil.example%2Fphish'),
        'student',
      ),
      'https://chat.fuwa.ai.id/',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('https://auth.fuwa.ai.id/?next=//evil.example'),
        'teacher',
      ),
      'https://admin.fuwa.ai.id/',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('https://auth.fuwa.ai.id/?next=https%3A%2F%2Fauth.fuwa.ai.id%2F'),
        'student',
      ),
      'https://chat.fuwa.ai.id/',
    );
    assert.equal(
      resolveSafePostLoginTarget(new URL('https://auth.fuwa.ai.id/'), 'guru'),
      'https://admin.fuwa.ai.id/',
    );
    assert.equal(
      resolveSafePostLoginTarget(
        new URL('http://localhost:1234/login'),
        'teacher',
      ),
      '/admin',
    );
  });
});
