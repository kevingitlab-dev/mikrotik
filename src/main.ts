import './style.css';
import { initLang, setLang, getLang, t } from './i18n';
import { Header, initHeader } from './components/Header';
import { Hero } from './components/Hero';
import { Credentials } from './components/Credentials';
import { Services } from './components/Services';
import { TopologyCases } from './components/TopologyCases';
import { Comparison, Process } from './components/Comparison';
import { ScopeEstimator, initEstimator } from './components/ScopeEstimator';
import { FAQ, initFAQ } from './components/FAQ';
import { Footer, initFooter } from './components/Footer';

initLang();

const app = document.getElementById('app') as HTMLElement;
app.innerHTML = `
<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-brand" data-i18n="common.skip">${t('common.skip')}</a>
${Header()}
<main id="main">
${Hero()}${Credentials()}${Services()}${TopologyCases()}${Comparison()}${Process()}${ScopeEstimator()}${FAQ()}
</main>
${Footer()}`;

initHeader();
initEstimator();
initFAQ();
initFooter();
setLang(getLang(), false);
