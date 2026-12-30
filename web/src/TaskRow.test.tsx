import {test,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {TaskRow} from './TaskRow';
test('displays task status and owner',()=>{const html=renderToStaticMarkup(<TaskRow task={{id:'T1',title:'Example',owner_name:'Alex',status:'Finished',readyForReview:true}}/>);expect(html).toContain('Finished');expect(html).toContain('Alex')});
