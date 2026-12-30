import {test,expect} from 'vitest';
import {renderToStaticMarkup} from 'react-dom/server';
import {TaskRow} from './TaskRow';
const task={id:'T1',title:'Example',owner_name:'Alex',status:'Finished',readyForReview:true};
test('ready proposal displays label',()=>expect(renderToStaticMarkup(<TaskRow task={task}/>)).toContain('Ready for review'));
test('unready proposal hides label',()=>expect(renderToStaticMarkup(<TaskRow task={{...task,readyForReview:false}}/>)).not.toContain('Ready for review'));
