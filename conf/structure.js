
/**
structure.js (dynamic)
Published by RWD uPerform 5.10.0.214
*/

var initStructure = function()
{
	try
	{
		//Sim Title
		engine.simTitle="MIC Creation";

		group1=new Group(
		{caption:"%26%238234%3BAGD(4)%2F200%20SAP%20Easy%20Access%26%238236%3B"}
		);

			step_424339968=new Step(
			{screen:{file:"i0000001.jpg",overlays:null},cursor:"c0000002.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"424339968",content:[{text:"Click control "},{image:"o0000038.png"},{text:"."}]}
			);

				action_f166724162=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:48,y:47,width:176,height:27},cursor:{file:"c0000001.png",x:171,y:76},route:"1887359267",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f166724162"}
				);

			step_424339968.addAction(action_f166724162);

				note_f166724162=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:259,y:105,width:189,height:48},file:"f166724162.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:224,y:74},rectangle:{x:252,y:101,width:198,height:56},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f166724162"}
				);

			step_424339968.addNote(note_f166724162);

		group1.addStep(step_424339968);

			step_1887359267=new Step(
			{screen:{file:"i0000002.jpg",overlays:null},cursor:"c0000004.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1887359267",content:[{text:"Press %22Shift + Q%22."}]}
			);

				action_1719821152=new ActionKey(
				{key:81,hint:"",isDefault:true,modifiers:{alt:false,ctrl:false,shift:true},rectangle:{x:48,y:46,width:176,height:27},cursor:{file:"c0000003.png",x:171,y:75},route:"f1861923725",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1719821152"}
				);

			step_1887359267.addAction(action_1719821152);

				note_1719821152=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:146,y:95,width:152,height:72},file:"1719821152.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:224,y:73},rectangle:{x:140,y:91,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1719821152"}
				);

			step_1887359267.addNote(note_1719821152);

		group1.addStep(step_1887359267);

			step_f1861923725=new Step(
			{screen:{file:"i0000003.jpg",overlays:null},cursor:"c0000006.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1861923725",content:[{text:"Type %22‪QS21‬%22 in the control."}]}
			);

				action_f1918688563=new ActionEditExact(
				{text:"QS21",caseSensitive:false,pattern:"",hint:"",isDefault:true,rectangle:{x:48,y:46,width:176,height:27},cursor:{file:"c0000005.png",x:171,y:75},route:"f1264904271",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1918688563"}
				);

			step_f1861923725.addAction(action_f1918688563);

				note_f1918688563=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:146,y:95,width:152,height:72},file:"f1918688563.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:224,y:73},rectangle:{x:140,y:91,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1918688563"}
				);

			step_f1861923725.addNote(note_f1918688563);

		group1.addStep(step_f1861923725);

			step_f1264904271=new Step(
			{screen:{file:"i0000004.jpg",overlays:null},cursor:"c0000008.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1264904271",content:[{text:"Click control "},{image:"o0000004.png"},{text:"."}]}
			);

				action_2008957581=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:9,y:47,width:31,height:30},cursor:{file:"c0000007.png",x:31,y:78},route:"1411951888",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_2008957581"}
				);

			step_f1264904271.addAction(action_2008957581);

				note_2008957581=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:75,y:109,width:152,height:72},file:"2008957581.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:40,y:77},rectangle:{x:68,y:105,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_2008957581"}
				);

			step_f1264904271.addNote(note_2008957581);

		group1.addStep(step_f1264904271);

		group2=new Group(
		{caption:"%26%238234%3BAGD(4)%2F200%20Create%20Master%20Inspection%20Characteristic%3A%20Initial%20Screen%26%238236%3B"}
		);

			step_1411951888=new Step(
			{screen:{file:"i0000005.jpg",overlays:null},cursor:"c0000010.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1411951888",content:[{text:"Press %22Shift + K%22."}]}
			);

				action_f2101726491=new ActionKey(
				{key:75,hint:"",isDefault:true,modifiers:{alt:false,ctrl:false,shift:true},rectangle:{x:175,y:216,width:113,height:20},cursor:{file:"c0000009.png",x:290,y:283},route:"998399058",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f2101726491"}
				);

			step_1411951888.addAction(action_f2101726491);

				note_f2101726491=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:323,y:112,width:152,height:72},file:"f2101726491.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:288,y:216},rectangle:{x:316,y:108,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f2101726491"}
				);

			step_1411951888.addNote(note_f2101726491);

		group2.addStep(step_1411951888);

			step_998399058=new Step(
			{screen:{file:"i0000006.jpg",overlays:null},cursor:"c0000012.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"998399058",content:[{text:"Type %22‪K‬%22 in the control."}]}
			);

				action_f1637391383=new ActionEditExact(
				{text:"K",caseSensitive:false,pattern:"",hint:"",isDefault:true,rectangle:{x:175,y:216,width:113,height:20},cursor:{file:"c0000011.png",x:290,y:283},route:"f1793734705",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1637391383"}
				);

			step_998399058.addAction(action_f1637391383);

				note_f1637391383=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:323,y:112,width:152,height:72},file:"f1637391383.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:288,y:216},rectangle:{x:316,y:108,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1637391383"}
				);

			step_998399058.addNote(note_f1637391383);

		group2.addStep(step_998399058);

		group3=new Group(
		{caption:"%26%238234%3BTypeAheadPopup%26%238236%3B"}
		);

			step_f1793734705=new Step(
			{screen:{file:"i0000007.jpg",overlays:null},cursor:"c0000014.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1793734705",content:[{text:"Press %22Shift + H%22."}]}
			);

				action_905072409=new ActionKey(
				{key:72,hint:"",isDefault:true,modifiers:{alt:false,ctrl:false,shift:true},rectangle:{x:184,y:214,width:113,height:20},cursor:{file:"c0000013.png",x:302,y:281},route:"f1424664130",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_905072409"}
				);

			step_f1793734705.addAction(action_905072409);

				note_905072409=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:332,y:110,width:152,height:72},file:"905072409.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:298,y:214},rectangle:{x:326,y:106,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_905072409"}
				);

			step_f1793734705.addNote(note_905072409);

		group3.addStep(step_f1793734705);

			step_f1424664130=new Step(
			{screen:{file:"i0000008.jpg",overlays:null},cursor:"c0000016.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1424664130",content:[{text:"Type %22‪HI‬%22 in the control."}]}
			);

				action_f763887044=new ActionEditExact(
				{text:"HI",caseSensitive:false,pattern:"",hint:"",isDefault:true,rectangle:{x:184,y:214,width:113,height:20},cursor:{file:"c0000015.png",x:302,y:281},route:"1766998162",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f763887044"}
				);

			step_f1424664130.addAction(action_f763887044);

				note_f763887044=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:332,y:110,width:152,height:72},file:"f763887044.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:298,y:214},rectangle:{x:326,y:106,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f763887044"}
				);

			step_f1424664130.addNote(note_f763887044);

		group3.addStep(step_f1424664130);

			step_1766998162=new Step(
			{screen:{file:"i0000009.jpg",overlays:null},cursor:"c0000018.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1766998162",content:[{text:"Click combo box "},{image:"o0000009.png"},{text:"."}]}
			);

				action_1489521908=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:228,y:220,width:158,height:22},cursor:{file:"c0000017.png",x:385,y:289},route:"f829043991",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1489521908"}
				);

			step_1766998162.addAction(action_1489521908);

				note_1489521908=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:47,y:116,width:152,height:72},file:"1489521908.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:228,y:220},rectangle:{x:40,y:112,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1489521908"}
				);

			step_1766998162.addNote(note_1489521908);

		group3.addStep(step_1766998162);

			step_f829043991=new Step(
			{screen:{file:"i0000010.jpg",overlays:null},cursor:"c0000020.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f829043991",content:[{text:"Click list item "},{image:"o0000010.png"},{text:"."}]}
			);

				action_f1707710013=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:232,y:268,width:48,height:22},cursor:{file:"c0000019.png",x:320,y:349},route:"673245650",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1707710013"}
				);

			step_f829043991.addAction(action_f1707710013);

				note_f1707710013=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:50,y:164,width:152,height:72},file:"f1707710013.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:232,y:268},rectangle:{x:44,y:160,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1707710013"}
				);

			step_f829043991.addNote(note_f1707710013);

		group3.addStep(step_f829043991);

		group4=new Group(
		{caption:"%26%238234%3BAGD(4)%2F200%20Create%20Master%20Inspection%20Characteristic%3A%20Initial%20Screen%26%238236%3B"}
		);

			step_673245650=new Step(
			{screen:{file:"i0000011.jpg",overlays:null},cursor:"c0000022.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"673245650",content:[{text:"Click control "},{image:"o0000011.png"},{text:"."}]}
			);

				action_1191286174=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:228,y:246,width:84,height:22},cursor:{file:"c0000021.png",x:338,y:322},route:"f1513484287",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1191286174"}
				);

			step_673245650.addAction(action_1191286174);

				note_1191286174=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:47,y:142,width:152,height:72},file:"1191286174.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:228,y:246},rectangle:{x:40,y:138,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1191286174"}
				);

			step_673245650.addNote(note_1191286174);

		group4.addStep(step_673245650);

			step_f1513484287=new Step(
			{screen:{file:"i0000013.jpg",overlays:null},cursor:"c0000026.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1513484287",content:[{text:"Type %22‪‬%22 in the control."}]}
			);

				action_599381650=new ActionEditExact(
				{text:"",caseSensitive:false,pattern:"",hint:"",isDefault:true,rectangle:{x:228,y:246,width:84,height:22},cursor:{file:"c0000025.png",x:338,y:322},route:"2147186204",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_599381650"}
				);

			step_f1513484287.addAction(action_599381650);

				note_599381650=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:323,y:138,width:152,height:72},file:"599381650.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:312,y:246},rectangle:{x:316,y:134,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_599381650"}
				);

			step_f1513484287.addNote(note_599381650);

		group4.addStep(step_f1513484287);

			step_2147186204=new Step(
			{screen:{file:"i0000014.jpg",overlays:null},cursor:"c0000028.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"2147186204",content:[{text:"Click control "},{image:"o0000014.png"},{text:"."}]}
			);

				action_f1950135927=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:228,y:246,width:84,height:22},cursor:{file:"c0000027.png",x:338,y:322},route:"1250082290",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1950135927"}
				);

			step_2147186204.addAction(action_f1950135927);

				note_f1950135927=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:47,y:142,width:152,height:72},file:"f1950135927.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:228,y:246},rectangle:{x:40,y:138,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1950135927"}
				);

			step_2147186204.addNote(note_f1950135927);

		group4.addStep(step_2147186204);

			step_1250082290=new Step(
			{screen:{file:"i0000015.jpg",overlays:null},cursor:"c0000030.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1250082290",content:[{text:"Type %22‪‬%22 in the control."}]}
			);

				action_1692025881=new ActionEditExact(
				{text:"",caseSensitive:false,pattern:"",hint:"",isDefault:true,rectangle:{x:228,y:246,width:84,height:22},cursor:{file:"c0000029.png",x:338,y:322},route:"638150466",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1692025881"}
				);

			step_1250082290.addAction(action_1692025881);

				note_1692025881=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:323,y:138,width:152,height:72},file:"1692025881.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:312,y:246},rectangle:{x:316,y:134,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1692025881"}
				);

			step_1250082290.addNote(note_1692025881);

		group4.addStep(step_1250082290);

			step_638150466=new Step(
			{screen:{file:"i0000016.jpg",overlays:null},cursor:"c0000032.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"638150466",content:[{text:"Click combo box "},{image:"o0000016.png"},{text:"."}]}
			);

				action_f687829331=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:228,y:272,width:103,height:22},cursor:{file:"c0000031.png",x:350,y:355},route:"f555618995",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f687829331"}
				);

			step_638150466.addAction(action_f687829331);

				note_f687829331=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:47,y:168,width:152,height:72},file:"f687829331.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:228,y:272},rectangle:{x:40,y:164,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f687829331"}
				);

			step_638150466.addNote(note_f687829331);

		group4.addStep(step_638150466);

			step_f555618995=new Step(
			{screen:{file:"i0000017.jpg",overlays:null},cursor:"c0000034.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f555618995",content:[{text:"Click control "},{image:"o0000017.png"},{text:"."}]}
			);

				action_f1880997995=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:9,y:47,width:31,height:30},cursor:{file:"c0000033.png",x:31,y:78},route:"f849693290",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1880997995"}
				);

			step_f555618995.addAction(action_f1880997995);

				note_f1880997995=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:75,y:109,width:152,height:72},file:"f1880997995.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:40,y:77},rectangle:{x:68,y:105,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1880997995"}
				);

			step_f555618995.addNote(note_f1880997995);

		group4.addStep(step_f555618995);

		group5=new Group(
		{caption:"%26%238234%3BAGD(4)%2F200%20Create%20Master%20Inspection%20Characteristic%3A%20General%20Data%26%238236%3B"}
		);

			step_f849693290=new Step(
			{screen:{file:"i0000018.jpg",overlays:null},cursor:"c0000036.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f849693290",content:[{text:"Click check box "},{image:"o0000018.png"},{text:"."}]}
			);

				action_f367805702=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:288,y:278,width:11,height:11},cursor:{file:"c0000035.png",x:367,y:355},route:"616016453",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f367805702"}
				);

			step_f849693290.addAction(action_f367805702);

				note_f367805702=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:106,y:174,width:152,height:72},file:"f367805702.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:288,y:278},rectangle:{x:100,y:170,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f367805702"}
				);

			step_f849693290.addNote(note_f367805702);

		group5.addStep(step_f849693290);

			step_616016453=new Step(
			{screen:{file:"i0000019.jpg",overlays:null},cursor:"c0000038.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"616016453",content:[{text:"Click check box "},{image:"o0000019.png"},{text:"."}]}
			);

				action_1711058159=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:537,y:278,width:11,height:11},cursor:{file:"c0000037.png",x:679,y:355},route:"974373435",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1711058159"}
				);

			step_616016453.addAction(action_1711058159);

				note_1711058159=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:356,y:174,width:152,height:72},file:"1711058159.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:537,y:278},rectangle:{x:349,y:170,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1711058159"}
				);

			step_616016453.addNote(note_1711058159);

		group5.addStep(step_616016453);

			step_974373435=new Step(
			{screen:{file:"i0000020.jpg",overlays:null},cursor:"c0000040.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"974373435",content:[{text:"Click check box "},{image:"o0000020.png"},{text:"."}]}
			);

				action_855844497=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:288,y:278,width:11,height:11},cursor:{file:"c0000039.png",x:367,y:355},route:"f1750039239",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_855844497"}
				);

			step_974373435.addAction(action_855844497);

				note_855844497=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:106,y:174,width:152,height:72},file:"855844497.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:288,y:278},rectangle:{x:100,y:170,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_855844497"}
				);

			step_974373435.addNote(note_855844497);

		group5.addStep(step_974373435);

			step_f1750039239=new Step(
			{screen:{file:"i0000021.jpg",overlays:null},cursor:"c0000042.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1750039239",content:[{text:"Click control "},{image:"o0000021.png"},{text:"."}]}
			);

				action_1474951316=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:219,y:352,width:304,height:22},cursor:{file:"c0000041.png",x:464,y:454},route:"137172032",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1474951316"}
				);

			step_f1750039239.addAction(action_1474951316);

				note_1474951316=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:37,y:248,width:152,height:72},file:"1474951316.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:219,y:352},rectangle:{x:31,y:244,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1474951316"}
				);

			step_f1750039239.addNote(note_1474951316);

		group5.addStep(step_f1750039239);

			step_137172032=new Step(
			{screen:{file:"i0000022.jpg",overlays:null},cursor:"c0000044.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"137172032",content:[{text:"Click control "},{image:"o0000022.png"},{text:"."}]}
			);

				action_f1997024337=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:219,y:404,width:391,height:22},cursor:{file:"c0000043.png",x:518,y:520},route:"1901848054",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1997024337"}
				);

			step_137172032.addAction(action_f1997024337);

				note_f1997024337=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:37,y:300,width:152,height:72},file:"f1997024337.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:219,y:404},rectangle:{x:31,y:296,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1997024337"}
				);

			step_137172032.addNote(note_f1997024337);

		group5.addStep(step_137172032);

			step_1901848054=new Step(
			{screen:{file:"i0000023.jpg",overlays:null},cursor:"c0000046.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1901848054",content:[{text:"Click control "},{image:"o0000023.png"},{text:"."}]}
			);

				action_2005308153=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:219,y:404,width:391,height:22},cursor:{file:"c0000045.png",x:518,y:520},route:"f1032175377",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_2005308153"}
				);

			step_1901848054.addAction(action_2005308153);

				note_2005308153=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:37,y:300,width:152,height:72},file:"2005308153.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:219,y:404},rectangle:{x:31,y:296,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_2005308153"}
				);

			step_1901848054.addNote(note_2005308153);

		group5.addStep(step_1901848054);

			step_f1032175377=new Step(
			{screen:{file:"i0000024.jpg",overlays:null},cursor:"c0000048.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1032175377",content:[{text:"Type %22‪‬%22 in the control."}]}
			);

				action_1087270296=new ActionEditExact(
				{text:"",caseSensitive:false,pattern:"",hint:"",isDefault:true,rectangle:{x:219,y:404,width:391,height:22},cursor:{file:"c0000047.png",x:518,y:520},route:"863412258",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1087270296"}
				);

			step_f1032175377.addAction(action_1087270296);

				note_1087270296=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:313,y:296,width:152,height:72},file:"1087270296.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:414,y:404},rectangle:{x:307,y:292,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1087270296"}
				);

			step_f1032175377.addNote(note_1087270296);

		group5.addStep(step_f1032175377);

			step_863412258=new Step(
			{screen:{file:"i0000025.jpg",overlays:null},cursor:"c0000050.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"863412258",content:[{text:"Click control "},{image:"o0000025.png"},{text:"."}]}
			);

				action_1212993615=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:219,y:431,width:391,height:22},cursor:{file:"c0000049.png",x:518,y:553},route:"f1257108727",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1212993615"}
				);

			step_863412258.addAction(action_1212993615);

				note_1212993615=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:37,y:327,width:152,height:72},file:"1212993615.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:219,y:431},rectangle:{x:31,y:323,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1212993615"}
				);

			step_863412258.addNote(note_1212993615);

		group5.addStep(step_863412258);

			step_f1257108727=new Step(
			{screen:{file:"i0000026.jpg",overlays:null},cursor:"c0000052.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1257108727",content:[{text:"Click control "},{image:"o0000026.png"},{text:"."}]}
			);

				action_136095881=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:219,y:431,width:391,height:22},cursor:{file:"c0000051.png",x:518,y:553},route:"1749634258",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_136095881"}
				);

			step_f1257108727.addAction(action_136095881);

				note_136095881=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:37,y:327,width:152,height:72},file:"136095881.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:219,y:431},rectangle:{x:31,y:323,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_136095881"}
				);

			step_f1257108727.addNote(note_136095881);

		group5.addStep(step_f1257108727);

			step_1749634258=new Step(
			{screen:{file:"i0000027.jpg",overlays:null},cursor:"c0000054.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1749634258",content:[{text:"Type %22‪‬%22 in the control."}]}
			);

				action_1696739918=new ActionEditExact(
				{text:"",caseSensitive:false,pattern:"",hint:"",isDefault:true,rectangle:{x:219,y:431,width:391,height:22},cursor:{file:"c0000053.png",x:518,y:553},route:"1691234649",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1696739918"}
				);

			step_1749634258.addAction(action_1696739918);

				note_1696739918=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:313,y:323,width:152,height:72},file:"1696739918.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:414,y:431},rectangle:{x:307,y:319,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1696739918"}
				);

			step_1749634258.addNote(note_1696739918);

		group5.addStep(step_1749634258);

			step_1691234649=new Step(
			{screen:{file:"i0000028.jpg",overlays:null},cursor:"c0000056.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1691234649",content:[{text:"Click control "},{image:"o0000028.png"},{text:"."}]}
			);

				action_f436568934=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:219,y:457,width:391,height:22},cursor:{file:"c0000055.png",x:518,y:586},route:"f1553993888",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f436568934"}
				);

			step_1691234649.addAction(action_f436568934);

				note_f436568934=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:37,y:353,width:152,height:72},file:"f436568934.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:219,y:457},rectangle:{x:31,y:349,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f436568934"}
				);

			step_1691234649.addNote(note_f436568934);

		group5.addStep(step_1691234649);

			step_f1553993888=new Step(
			{screen:{file:"i0000029.jpg",overlays:null},cursor:"c0000058.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1553993888",content:[{text:"Click control "},{image:"o0000029.png"},{text:"."}]}
			);

				action_1003074560=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:219,y:431,width:391,height:22},cursor:{file:"c0000057.png",x:518,y:553},route:"1676004922",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1003074560"}
				);

			step_f1553993888.addAction(action_1003074560);

				note_1003074560=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:37,y:327,width:152,height:72},file:"1003074560.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:219,y:431},rectangle:{x:31,y:323,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1003074560"}
				);

			step_f1553993888.addNote(note_1003074560);

		group5.addStep(step_f1553993888);

			step_1676004922=new Step(
			{screen:{file:"i0000030.jpg",overlays:null},cursor:"c0000060.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1676004922",content:[{text:"Click control "},{image:"o0000030.png"},{text:"."}]}
			);

				action_1142613305=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:288,y:409,width:113,height:20},cursor:{file:"c0000059.png",x:432,y:525},route:"1623877351",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1142613305"}
				);

			step_1676004922.addAction(action_1142613305);

				note_1142613305=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:107,y:305,width:152,height:72},file:"1142613305.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:288,y:409},rectangle:{x:100,y:301,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1142613305"}
				);

			step_1676004922.addNote(note_1142613305);

		group5.addStep(step_1676004922);

			step_1623877351=new Step(
			{screen:{file:"i0000031.jpg",overlays:null},cursor:"c0000062.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1623877351",content:[{text:"Click control "},{image:"o0000031.png"},{text:"."}]}
			);

				action_1135065733=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:401,y:536,width:199,height:23},cursor:{file:"c0000061.png",x:626,y:685},route:"f539690967",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1135065733"}
				);

			step_1623877351.addAction(action_1135065733);

				note_1135065733=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:220,y:432,width:152,height:72},file:"1135065733.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:401,y:536},rectangle:{x:213,y:428,width:161,height:80},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1135065733"}
				);

			step_1623877351.addNote(note_1135065733);

		group5.addStep(step_1623877351);

		group6=new Group(
		{caption:"%26%238234%3BAGD(4)%2F200%20Edit%20Characteristic%20Control%20Indicators%26%238236%3B"}
		);

			step_f539690967=new Step(
			{screen:{file:"i0000032.jpg",overlays:null},cursor:"c0000064.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f539690967",content:[{text:"Click check box "},{image:"o0000032.png"},{text:"."}]}
			);

				action_f1503358783=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:429,y:156,width:14,height:14},cursor:{file:"c0000063.png",x:436,y:163},route:"f135968771",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1503358783"}
				);

			step_f539690967.addAction(action_f1503358783);

				note_f1503358783=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:202,y:26,width:190,height:90},file:"f1503358783.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:429,y:156},rectangle:{x:194,y:21,width:201,height:100},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1503358783"}
				);

			step_f539690967.addNote(note_f1503358783);

		group6.addStep(step_f539690967);

			step_f135968771=new Step(
			{screen:{file:"i0000032.jpg",overlays:[{rectangle:{x:1,y:45,width:501,height:9},file:"i0000033_1.jpg"},{rectangle:{x:1,y:74,width:501,height:9},file:"i0000033_2.jpg"},{rectangle:{x:421,y:144,width:285,height:9},file:"i0000033_3.jpg"},{rectangle:{x:430,y:157,width:12,height:12},file:"i0000033_4.jpg"},{rectangle:{x:421,y:173,width:285,height:9},file:"i0000033_5.jpg"},{rectangle:{x:19,y:253,width:18,height:18},file:"i0000033_6.jpg"}]},cursor:"c0000066.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f135968771",content:[{text:"Click check box "},{image:"o0000033.png"},{text:"."}]}
			);

				action_f518629414=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:21,y:255,width:14,height:14},cursor:{file:"c0000065.png",x:28,y:262},route:"1049861566",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f518629414"}
				);

			step_f135968771.addAction(action_f518629414);

				note_f518629414=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:78,y:125,width:200,height:23},file:"f518629414.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:35,y:255},rectangle:{x:70,y:120,width:211,height:33},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f518629414"}
				);

			step_f135968771.addNote(note_f518629414);

		group6.addStep(step_f135968771);

		group7=new Group(
		{caption:"%26%238234%3BAGD(4)%2F200%20Create%20Master%20Inspection%20Characteristic%3A%20General%20Data%26%238236%3B"}
		);

			step_1049861566=new Step(
			{screen:{file:"i0000034.jpg",overlays:null},cursor:"c0000068.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1049861566",content:[{text:"Click control "},{image:"o0000034.png"},{text:"."}]}
			);

				action_f963063598=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:401,y:536,width:199,height:23},cursor:{file:"c0000067.png",x:626,y:685},route:"f1400145588",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f963063598"}
				);

			step_1049861566.addAction(action_f963063598);

				note_f963063598=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:220,y:432,width:212,height:44},file:"f963063598.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:401,y:536},rectangle:{x:213,y:428,width:221,height:52},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f963063598"}
				);

			step_1049861566.addNote(note_f963063598);

		group7.addStep(step_1049861566);

		group8=new Group(
		{caption:"%26%238234%3BAGD(4)%2F200%20Assigned%20Inspection%20Catalogs%26%238236%3B"}
		);

			step_f1400145588=new Step(
			{screen:{file:"i0000035.jpg",overlays:null},cursor:"c0000070.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"f1400145588",content:[{text:"Click control "},{image:"o0000035.png"},{text:"."}]}
			);

				action_f1280619192=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:319,y:121,width:142,height:26},cursor:{file:"c0000069.png",x:390,y:134},route:"1465326980",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1280619192"}
				);

			step_f1400145588.addAction(action_f1280619192);

				note_f1280619192=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:8,y:5,width:200,height:53},file:"f1280619192.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:319,y:121},rectangle:{x:0,y:0,width:211,height:63},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f1280619192"}
				);

			step_f1400145588.addNote(note_f1280619192);

		group8.addStep(step_f1400145588);

		group9=new Group(
		{caption:"%26%238234%3BAGD(4)%2F200%20Catalog%20Selection%26%238236%3B"}
		);

			step_1465326980=new Step(
			{screen:{file:"i0000036.jpg",overlays:null},cursor:"c0000072.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1465326980",content:[{text:"Double-click control "},{image:"o0000036.png"},{text:"."}]}
			);

				action_1677671981=new ActionMouse(
				{button:"leftdoubleclick",numberOfClicks:2,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:47,y:98,width:142,height:26},cursor:{file:"c0000071.png",x:118,y:111},route:"1671717950",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1677671981"}
				);

			step_1465326980.addAction(action_1677671981);

				note_1677671981=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:232,y:164,width:200,height:53},file:"1677671981.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:189,y:124},rectangle:{x:224,y:159,width:211,height:63},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_1677671981"}
				);

			step_1465326980.addNote(note_1677671981);

		group9.addStep(step_1465326980);

		group10=new Group(
		{caption:"%26%238234%3BAGD(4)%2F200%20Create%20Master%20Inspection%20Characteristic%3A%20General%20Data%26%238236%3B"}
		);

			step_1671717950=new Step(
			{screen:{file:"i0000037.jpg",overlays:null},cursor:"c0000074.png",audio:"",autoPlaybackTime:1500,helpText:"Your%20response%20was%20not%20correct.%20Would%20you%20like%20assistance%3F",assess:true,composite:false,transcript:"",tooltips:null,id:"1671717950",content:[{text:"Click control "},{image:"o0000037.png"},{text:"."}]}
			);

				action_f535868570=new ActionMouse(
				{button:"leftclick",numberOfClicks:1,isDefault:true,modifiers:{alt:false,ctrl:false,shift:false},rectangle:{x:259,y:47,width:31,height:30},cursor:{file:"c0000073.png",x:343,y:78},route:"2122195836",borderColor:{a:255,r:255,g:0,b:0},borderWidth:2,flashing:false,isRTL:false,hotspotStandard:true,hotspotAuto:true,assessHelpMode:1,selfHelpMode:1,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f535868570"}
				);

			step_1671717950.addAction(action_f535868570);

				note_f535868570=new Note(
				{icon:{rectangle:{x:0,y:0,width:0,height:0},file:"noteicon_0.png"},image:{hyperlinks:null,rectangle:{x:77,y:109,width:160,height:33},file:"f535868570.jpg"},backColor:{a:255,r:255,g:255,b:214},borderColor:{a:255,r:0,g:0,b:0},borderWidth:1,pointer:{x:259,y:77},rectangle:{x:71,y:105,width:169,height:41},visible:true,cornerRadius:10,modes:[0,1],assessHelpMode:1,selfHelpMode:1,notetailStandard:true,notetailAuto:true,assessTime:0,selfTime:0,standardTime:0,displayNoteTime:0,duration:0,entryAnimation:"display",exitAnimation:"hide",selfEntryAnimation:"display",standardEntryAnimation:"display",assessEntryAnimation:"display",actionid:"action_f535868570"}
				);

			step_1671717950.addNote(note_f535868570);

		group10.addStep(step_1671717950);

		group11=new Group(
		{caption:"End%20of%20simulation."}
		);

			step_2122195836=new Step(
			{screen:{file:"i0000038.jpg",overlays:null},cursor:"",audio:"",autoPlaybackTime:0,helpText:"",assess:false,composite:false,transcript:"",tooltips:null,id:"2122195836",content:[{text:"End of simulation."}]}
			);

		group11.addStep(step_2122195836);




		Utils.debug.trace('Structure initialized successfully');		
	}
	catch(e)
	{
		Utils.debug.trace('Error: Cannot inialize structure: '+(e.description || e));
	}
};
