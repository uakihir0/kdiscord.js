(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js', './kotlinx-serialization-kotlinx-serialization-json.js', './kotlinx-coroutines-core.js', './khttpclient.js', './ktor-ktor-http.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'), require('./kotlinx-serialization-kotlinx-serialization-json.js'), require('./kotlinx-coroutines-core.js'), require('./khttpclient.js'), require('./ktor-ktor-http.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kdiscord-core'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-core'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'kdiscord-core'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-core'. Its dependency 'kotlinx-serialization-kotlinx-serialization-json' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-json' is loaded prior to 'kdiscord-core'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-core'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'kdiscord-core'.");
    }
    if (typeof khttpclient === 'undefined') {
      throw new Error("Error loading module 'kdiscord-core'. Its dependency 'khttpclient' was not found. Please, check whether 'khttpclient' is loaded prior to 'kdiscord-core'.");
    }
    if (typeof globalThis['ktor-ktor-http'] === 'undefined') {
      throw new Error("Error loading module 'kdiscord-core'. Its dependency 'ktor-ktor-http' was not found. Please, check whether 'ktor-ktor-http' is loaded prior to 'kdiscord-core'.");
    }
    globalThis['kdiscord-core'] = factory(typeof globalThis['kdiscord-core'] === 'undefined' ? {} : globalThis['kdiscord-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlinx-coroutines-core'], khttpclient, globalThis['ktor-ktor-http']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_work_socialhub_khttpclient, kotlin_io_ktor_ktor_http) {
  'use strict';
  //region block: imports
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.cc;
  var staticInitializationFailure = kotlin_kotlin.$_$.m9;
  var protoOf = kotlin_kotlin.$_$.bc;
  var initMetadataForCompanion = kotlin_kotlin.$_$.db;
  var initMetadataForInterface = kotlin_kotlin.$_$.gb;
  var defineProp = kotlin_kotlin.$_$.ua;
  var VOID = kotlin_kotlin.$_$.c;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.f4;
  var objectCreate = kotlin_kotlin.$_$.ac;
  var captureStack = kotlin_kotlin.$_$.la;
  var Exception$Exception_init_$Init$_0 = kotlin_kotlin.$_$.h4;
  var Exception = kotlin_kotlin.$_$.xf;
  var initMetadataForClass = kotlin_kotlin.$_$.cb;
  var initMetadataForObject = kotlin_kotlin.$_$.ib;
  var CoroutineImpl = kotlin_kotlin.$_$.j9;
  var await_0 = kotlin_kotlin.$_$.e3;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.r8;
  var jsIsFunction = kotlin_kotlin.$_$.wb;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.eb;
  var PluginGeneratedSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y1;
  var StringSerializer$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var ensureNotNull = kotlin_kotlin.$_$.vg;
  var THROW_CCE = kotlin_kotlin.$_$.eg;
  var UnknownFieldException$UnknownFieldException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var get_nullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u;
  var typeParametersSerializers = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t1;
  var GeneratedSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u1;
  var throwMissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e2;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m2;
  var IntSerializer$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k;
  var BooleanSerializer$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i;
  var DoubleSerializer$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j;
  var getKClass = kotlin_kotlin.$_$.vc;
  var ReferenceArraySerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z1;
  var LazyThreadSafetyMode$PUBLICATION$getInstance = kotlin_kotlin.$_$.g2;
  var lazy = kotlin_kotlin.$_$.ah;
  var contentDeepEquals = kotlin_kotlin.$_$.c6;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var SerializerFactory = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a2;
  var get_jsonPrimitive = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.u;
  var get_intOrNull = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.s;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var get_jsonObject = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.t;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.ug;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var Result$__get_isFailure__impl__57ml9p = kotlin_kotlin.$_$.r;
  var JsonObjectBuilder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.g;
  var put = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.x;
  var buildClassSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i1;
  var JsonDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.e;
  var isInterface = kotlin_kotlin.$_$.rb;
  var toString = kotlin_kotlin.$_$.fc;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var arrayOf = kotlin_kotlin.$_$.rg;
  var createKType = kotlin_kotlin.$_$.tc;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r2;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k2;
  var JsonEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.f;
  var getKClassFromExpression = kotlin_kotlin.$_$.uc;
  var toInt = kotlin_kotlin.$_$.xe;
  var Instant$Companion$getInstance = kotlin_kotlin.$_$.u2;
  var toDouble = kotlin_kotlin.$_$.ue;
  var numberToLong = kotlin_kotlin.$_$.ba;
  var throwNoWhenBranchMatchedException = kotlin_kotlin.$_$.n9;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.h3;
  var to = kotlin_kotlin.$_$.gh;
  var toMap = kotlin_kotlin.$_$.j8;
  var JsonObject = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.h;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.b6;
  var JsonArray = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.d;
  var get_boolean = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.l;
  var get_booleanOrNull = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.m;
  var get_double = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.n;
  var get_doubleOrNull = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.o;
  var get_float = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.p;
  var get_floatOrNull = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.q;
  var get_long = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.v;
  var get_longOrNull = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.w;
  var get_int = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.r;
  var JsonPrimitive = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.j;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var println = kotlin_kotlin.$_$.p9;
  var Enum = kotlin_kotlin.$_$.vf;
  var JsonNamingStrategy$Builtins$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.b;
  var SerializersModuleBuilder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g2;
  var Json = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.k;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var HttpRequest = kotlin_work_socialhub_khttpclient.$_$.b;
  var initMetadataForLambda = kotlin_kotlin.$_$.hb;
  var constructCallableReference = kotlin_kotlin.$_$.ta;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var withContext = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.n;
  var createInvariantKTypeProjection = kotlin_kotlin.$_$.rc;
  var promisify = kotlin_kotlin.$_$.v8;
  var copyToArray = kotlin_kotlin.$_$.s6;
  var encodeURLPathPart = kotlin_io_ktor_ktor_http.$_$.u1;
  var ContentType$Application$getInstance = kotlin_io_ktor_ktor_http.$_$.b;
  var UnsupportedOperationException$UnsupportedOperationException_init_$Create$ = kotlin_kotlin.$_$.e5;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(Discord$Companion);
  initMetadataForInterface(Discord, 'Discord');
  initMetadataForClass(DiscordException, 'DiscordException', VOID, Exception);
  initMetadataForObject(DiscordFactory, 'DiscordFactory');
  initMetadataForInterface(ChannelsResource, 'ChannelsResource', VOID, VOID, VOID, [1, 2, 0]);
  initMetadataForCoroutine(GatewayResource$$getGateway$virtualSuspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForInterface(GatewayResource, 'GatewayResource', VOID, VOID, VOID, [0, 1]);
  initMetadataForInterface(GuildsResource, 'GuildsResource', VOID, VOID, VOID, [1, 2]);
  initMetadataForInterface(MessagesResource, 'MessagesResource', VOID, VOID, VOID, [1, 2, 3]);
  initMetadataForInterface(ReactionsResource, 'ReactionsResource', VOID, VOID, VOID, [3, 4, 2]);
  initMetadataForInterface(UsersResource, 'UsersResource', VOID, VOID, VOID, [0, 1, 2]);
  initMetadataForClass(ChannelsCreateDmRequest, 'ChannelsCreateDmRequest');
  initMetadataForClass(GuildsListRequest, 'GuildsListRequest', GuildsListRequest);
  initMetadataForClass(MessagesCreateRequest, 'MessagesCreateRequest');
  initMetadataForClass(MessagesEditRequest, 'MessagesEditRequest');
  initMetadataForClass(MessagesListRequest, 'MessagesListRequest');
  initMetadataForCompanion(GatewayResponse$Companion);
  initMetadataForObject(GatewayResponse$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(GatewayResponse, 'GatewayResponse', GatewayResponse, VOID, VOID, VOID, VOID, {0: GatewayResponse$$serializer$getInstance});
  initMetadataForCompanion(Attachment$Companion);
  initMetadataForObject(Attachment$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Attachment, 'Attachment', Attachment, VOID, VOID, VOID, VOID, {0: Attachment$$serializer$getInstance});
  initMetadataForCompanion(Channel$Companion);
  initMetadataForObject(Channel$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Channel, 'Channel', Channel, VOID, VOID, VOID, VOID, {0: Channel$$serializer$getInstance});
  initMetadataForCompanion(Embed$Companion);
  initMetadataForObject(Embed$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Embed, 'Embed', Embed, VOID, VOID, VOID, VOID, {0: Embed$$serializer$getInstance});
  initMetadataForCompanion(EmbedFooter$Companion);
  initMetadataForObject(EmbedFooter$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(EmbedFooter, 'EmbedFooter', EmbedFooter, VOID, VOID, VOID, VOID, {0: EmbedFooter$$serializer$getInstance});
  initMetadataForCompanion(EmbedMedia$Companion);
  initMetadataForObject(EmbedMedia$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(EmbedMedia, 'EmbedMedia', EmbedMedia, VOID, VOID, VOID, VOID, {0: EmbedMedia$$serializer$getInstance});
  initMetadataForCompanion(EmbedProvider$Companion);
  initMetadataForObject(EmbedProvider$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(EmbedProvider, 'EmbedProvider', EmbedProvider, VOID, VOID, VOID, VOID, {0: EmbedProvider$$serializer$getInstance});
  initMetadataForCompanion(EmbedAuthor$Companion);
  initMetadataForObject(EmbedAuthor$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(EmbedAuthor, 'EmbedAuthor', EmbedAuthor, VOID, VOID, VOID, VOID, {0: EmbedAuthor$$serializer$getInstance});
  initMetadataForCompanion(EmbedField$Companion);
  initMetadataForObject(EmbedField$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(EmbedField, 'EmbedField', EmbedField, VOID, VOID, VOID, VOID, {0: EmbedField$$serializer$getInstance});
  initMetadataForCompanion(Emoji$Companion);
  initMetadataForObject(Emoji$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Emoji, 'Emoji', Emoji, VOID, VOID, VOID, VOID, {0: Emoji$$serializer$getInstance});
  initMetadataForCompanion(Guild$Companion);
  initMetadataForObject(Guild$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Guild, 'Guild', Guild, VOID, VOID, VOID, VOID, {0: Guild$$serializer$getInstance});
  initMetadataForCompanion(GuildMember$Companion);
  initMetadataForObject(GuildMember$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(GuildMember, 'GuildMember', GuildMember, VOID, VOID, VOID, VOID, {0: GuildMember$$serializer$getInstance});
  initMetadataForCompanion(Message$Companion);
  initMetadataForObject(Message$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Message, 'Message', Message, VOID, VOID, VOID, VOID, {0: Message$$serializer$getInstance});
  initMetadataForCompanion(MessageReference$Companion);
  initMetadataForObject(MessageReference$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(MessageReference, 'MessageReference', MessageReference, VOID, VOID, VOID, VOID, {0: MessageReference$$serializer$getInstance});
  initMetadataForCompanion(MessageComponent$Companion, VOID, [SerializerFactory]);
  initMetadataForInterface(MessageComponent, 'MessageComponent', VOID, VOID, VOID, VOID, VOID, {0: MessageComponentSerializer$getInstance});
  initMetadataForCompanion(ActionRowComponent$Companion);
  initMetadataForObject(ActionRowComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ActionRowComponent, 'ActionRowComponent', ActionRowComponent, VOID, [MessageComponent], VOID, VOID, {0: ActionRowComponent$$serializer$getInstance});
  initMetadataForCompanion(ButtonComponent$Companion);
  initMetadataForObject(ButtonComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ButtonComponent, 'ButtonComponent', ButtonComponent, VOID, [MessageComponent], VOID, VOID, {0: ButtonComponent$$serializer$getInstance});
  initMetadataForCompanion(StringSelectComponent$Companion);
  initMetadataForObject(StringSelectComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(StringSelectComponent, 'StringSelectComponent', StringSelectComponent, VOID, [MessageComponent], VOID, VOID, {0: StringSelectComponent$$serializer$getInstance});
  initMetadataForCompanion(TextInputComponent$Companion);
  initMetadataForObject(TextInputComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(TextInputComponent, 'TextInputComponent', TextInputComponent, VOID, [MessageComponent], VOID, VOID, {0: TextInputComponent$$serializer$getInstance});
  initMetadataForCompanion(UserSelectComponent$Companion);
  initMetadataForObject(UserSelectComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(UserSelectComponent, 'UserSelectComponent', UserSelectComponent, VOID, [MessageComponent], VOID, VOID, {0: UserSelectComponent$$serializer$getInstance});
  initMetadataForCompanion(RoleSelectComponent$Companion);
  initMetadataForObject(RoleSelectComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(RoleSelectComponent, 'RoleSelectComponent', RoleSelectComponent, VOID, [MessageComponent], VOID, VOID, {0: RoleSelectComponent$$serializer$getInstance});
  initMetadataForCompanion(MentionableSelectComponent$Companion);
  initMetadataForObject(MentionableSelectComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(MentionableSelectComponent, 'MentionableSelectComponent', MentionableSelectComponent, VOID, [MessageComponent], VOID, VOID, {0: MentionableSelectComponent$$serializer$getInstance});
  initMetadataForCompanion(ChannelSelectComponent$Companion);
  initMetadataForObject(ChannelSelectComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ChannelSelectComponent, 'ChannelSelectComponent', ChannelSelectComponent, VOID, [MessageComponent], VOID, VOID, {0: ChannelSelectComponent$$serializer$getInstance});
  initMetadataForCompanion(SectionComponent$Companion);
  initMetadataForObject(SectionComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(SectionComponent, 'SectionComponent', SectionComponent, VOID, [MessageComponent], VOID, VOID, {0: SectionComponent$$serializer$getInstance});
  initMetadataForCompanion(TextDisplayComponent$Companion);
  initMetadataForObject(TextDisplayComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(TextDisplayComponent, 'TextDisplayComponent', TextDisplayComponent, VOID, [MessageComponent], VOID, VOID, {0: TextDisplayComponent$$serializer$getInstance});
  initMetadataForCompanion(ThumbnailComponent$Companion);
  initMetadataForObject(ThumbnailComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ThumbnailComponent, 'ThumbnailComponent', ThumbnailComponent, VOID, [MessageComponent], VOID, VOID, {0: ThumbnailComponent$$serializer$getInstance});
  initMetadataForCompanion(MediaGalleryComponent$Companion);
  initMetadataForObject(MediaGalleryComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(MediaGalleryComponent, 'MediaGalleryComponent', MediaGalleryComponent, VOID, [MessageComponent], VOID, VOID, {0: MediaGalleryComponent$$serializer$getInstance});
  initMetadataForCompanion(FileComponent$Companion);
  initMetadataForObject(FileComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(FileComponent, 'FileComponent', FileComponent, VOID, [MessageComponent], VOID, VOID, {0: FileComponent$$serializer$getInstance});
  initMetadataForCompanion(SeparatorComponent$Companion);
  initMetadataForObject(SeparatorComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(SeparatorComponent, 'SeparatorComponent', SeparatorComponent, VOID, [MessageComponent], VOID, VOID, {0: SeparatorComponent$$serializer$getInstance});
  initMetadataForCompanion(ContainerComponent$Companion);
  initMetadataForObject(ContainerComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ContainerComponent, 'ContainerComponent', ContainerComponent, VOID, [MessageComponent], VOID, VOID, {0: ContainerComponent$$serializer$getInstance});
  initMetadataForCompanion(LabelComponent$Companion);
  initMetadataForObject(LabelComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(LabelComponent, 'LabelComponent', LabelComponent, VOID, [MessageComponent], VOID, VOID, {0: LabelComponent$$serializer$getInstance});
  initMetadataForCompanion(FileUploadComponent$Companion);
  initMetadataForObject(FileUploadComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(FileUploadComponent, 'FileUploadComponent', FileUploadComponent, VOID, [MessageComponent], VOID, VOID, {0: FileUploadComponent$$serializer$getInstance});
  initMetadataForCompanion(RadioGroupComponent$Companion);
  initMetadataForObject(RadioGroupComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(RadioGroupComponent, 'RadioGroupComponent', RadioGroupComponent, VOID, [MessageComponent], VOID, VOID, {0: RadioGroupComponent$$serializer$getInstance});
  initMetadataForCompanion(CheckboxGroupComponent$Companion);
  initMetadataForObject(CheckboxGroupComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(CheckboxGroupComponent, 'CheckboxGroupComponent', CheckboxGroupComponent, VOID, [MessageComponent], VOID, VOID, {0: CheckboxGroupComponent$$serializer$getInstance});
  initMetadataForCompanion(CheckboxComponent$Companion);
  initMetadataForObject(CheckboxComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(CheckboxComponent, 'CheckboxComponent', CheckboxComponent, VOID, [MessageComponent], VOID, VOID, {0: CheckboxComponent$$serializer$getInstance});
  initMetadataForCompanion(UnknownMessageComponent$Companion);
  initMetadataForObject(UnknownMessageComponent$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(UnknownMessageComponent, 'UnknownMessageComponent', UnknownMessageComponent, VOID, [MessageComponent], VOID, VOID, {0: UnknownMessageComponent$$serializer$getInstance});
  initMetadataForCompanion(SelectOption$Companion);
  initMetadataForObject(SelectOption$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(SelectOption, 'SelectOption', SelectOption, VOID, VOID, VOID, VOID, {0: SelectOption$$serializer$getInstance});
  initMetadataForCompanion(SelectDefaultValue$Companion);
  initMetadataForObject(SelectDefaultValue$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(SelectDefaultValue, 'SelectDefaultValue', SelectDefaultValue, VOID, VOID, VOID, VOID, {0: SelectDefaultValue$$serializer$getInstance});
  initMetadataForCompanion(ComponentChoice$Companion);
  initMetadataForObject(ComponentChoice$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ComponentChoice, 'ComponentChoice', ComponentChoice, VOID, VOID, VOID, VOID, {0: ComponentChoice$$serializer$getInstance});
  initMetadataForCompanion(MediaGalleryItem$Companion);
  initMetadataForObject(MediaGalleryItem$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(MediaGalleryItem, 'MediaGalleryItem', MediaGalleryItem, VOID, VOID, VOID, VOID, {0: MediaGalleryItem$$serializer$getInstance});
  initMetadataForCompanion(UnfurledMediaItem$Companion);
  initMetadataForObject(UnfurledMediaItem$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(UnfurledMediaItem, 'UnfurledMediaItem', UnfurledMediaItem, VOID, VOID, VOID, VOID, {0: UnfurledMediaItem$$serializer$getInstance});
  initMetadataForObject(MessageComponentSerializer, 'MessageComponentSerializer', VOID, VOID, [KSerializer]);
  initMetadataForCompanion(Reaction$Companion);
  initMetadataForObject(Reaction$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Reaction, 'Reaction', Reaction, VOID, VOID, VOID, VOID, {0: Reaction$$serializer$getInstance});
  initMetadataForCompanion(ReactionCountDetails$Companion);
  initMetadataForObject(ReactionCountDetails$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ReactionCountDetails, 'ReactionCountDetails', ReactionCountDetails, VOID, VOID, VOID, VOID, {0: ReactionCountDetails$$serializer$getInstance});
  initMetadataForCompanion(Role$Companion);
  initMetadataForObject(Role$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Role, 'Role', Role, VOID, VOID, VOID, VOID, {0: Role$$serializer$getInstance});
  initMetadataForCompanion(User$Companion);
  initMetadataForObject(User$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(User, 'User', User, VOID, VOID, VOID, VOID, {0: User$$serializer$getInstance});
  initMetadataForCompanion(UserPrimaryGuild$Companion);
  initMetadataForObject(UserPrimaryGuild$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(UserPrimaryGuild, 'UserPrimaryGuild', UserPrimaryGuild, VOID, VOID, VOID, VOID, {0: UserPrimaryGuild$$serializer$getInstance});
  initMetadataForClass(FileContent, 'FileContent');
  initMetadataForCompanion(RateLimit$Companion);
  initMetadataForClass(RateLimit, 'RateLimit', RateLimit);
  initMetadataForClass(Response, 'Response');
  initMetadataForClass(ResponseUnit, 'ResponseUnit', ResponseUnit);
  initMetadataForObject(AnySerializer, 'AnySerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(DiscordImpl, 'DiscordImpl', VOID, VOID, [Discord]);
  initMetadataForObject(InternalUtility, 'InternalUtility');
  initMetadataForCompanion(AbstractResourceImpl$Companion);
  initMetadataForClass(AbstractResourceImpl, 'AbstractResourceImpl', VOID, VOID, VOID, [1]);
  initMetadataForCompanion(ChannelsResourceImpl$CreateDmBody$Companion);
  initMetadataForObject(ChannelsResourceImpl$CreateDmBody$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(ChannelsResourceImpl$CreateDmBody, 'CreateDmBody', VOID, VOID, VOID, VOID, VOID, {0: ChannelsResourceImpl$CreateDmBody$$serializer$getInstance});
  initMetadataForLambda(ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(ChannelsResourceImpl$$getChannelCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ChannelsResourceImpl$$getChannel$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ChannelsResourceImpl$$listDmChannelsCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ChannelsResourceImpl$$listDmChannels$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ChannelsResourceImpl$$createDmCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ChannelsResourceImpl$$createDm$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(ChannelsResourceImpl, 'ChannelsResourceImpl', VOID, AbstractResourceImpl, [ChannelsResource], [1, 0]);
  initMetadataForLambda(GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(GatewayResourceImpl$$getGatewayCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GatewayResourceImpl$$getGateway$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(GatewayResourceImpl, 'GatewayResourceImpl', VOID, AbstractResourceImpl, [GatewayResource], [0, 1]);
  initMetadataForLambda(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(GuildsResourceImpl$$getCurrentUserGuildsCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GuildsResourceImpl$$getCurrentUserGuilds$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GuildsResourceImpl$$getGuildCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GuildsResourceImpl$$getGuild$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GuildsResourceImpl$$listGuildChannelsCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(GuildsResourceImpl$$listGuildChannels$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(GuildsResourceImpl, 'GuildsResourceImpl', VOID, AbstractResourceImpl, [GuildsResource], [1]);
  initMetadataForCompanion(MessagesResourceImpl$CreateMessageBody$Companion);
  initMetadataForObject(MessagesResourceImpl$CreateMessageBody$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForCompanion(MessagesResourceImpl$MessageReferenceBody$Companion);
  initMetadataForObject(MessagesResourceImpl$MessageReferenceBody$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForCompanion(MessagesResourceImpl$AttachmentBody$Companion);
  initMetadataForObject(MessagesResourceImpl$AttachmentBody$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForCompanion(MessagesResourceImpl$EditMessageBody$Companion);
  initMetadataForObject(MessagesResourceImpl$EditMessageBody$$serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(MessagesResourceImpl$CreateMessageBody, 'CreateMessageBody', VOID, VOID, VOID, VOID, VOID, {0: MessagesResourceImpl$CreateMessageBody$$serializer$getInstance});
  initMetadataForClass(MessagesResourceImpl$MessageReferenceBody, 'MessageReferenceBody', VOID, VOID, VOID, VOID, VOID, {0: MessagesResourceImpl$MessageReferenceBody$$serializer$getInstance});
  initMetadataForClass(MessagesResourceImpl$AttachmentBody, 'AttachmentBody', VOID, VOID, VOID, VOID, VOID, {0: MessagesResourceImpl$AttachmentBody$$serializer$getInstance});
  initMetadataForClass(MessagesResourceImpl$EditMessageBody, 'EditMessageBody', VOID, VOID, VOID, VOID, VOID, {0: MessagesResourceImpl$EditMessageBody$$serializer$getInstance});
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$list$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$get$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$create$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$edit$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$delete$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(MessagesResourceImpl$$listCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(MessagesResourceImpl$$list$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(MessagesResourceImpl$$getCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(MessagesResourceImpl$$get$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(MessagesResourceImpl$$createCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(MessagesResourceImpl$$create$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(MessagesResourceImpl$$editCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(MessagesResourceImpl$$edit$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(MessagesResourceImpl$$deleteCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(MessagesResourceImpl$$delete$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(MessagesResourceImpl, 'MessagesResourceImpl', VOID, AbstractResourceImpl, [MessagesResource], [1, 2]);
  initMetadataForLambda(ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(ReactionsResourceImpl$$createReactionCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ReactionsResourceImpl$$createReaction$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ReactionsResourceImpl$$deleteOwnReactionCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ReactionsResourceImpl$$deleteOwnReaction$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ReactionsResourceImpl$$getReactionsCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ReactionsResourceImpl$$getReactions$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ReactionsResourceImpl$$deleteAllReactionsCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ReactionsResourceImpl$$deleteAllReactions$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(ReactionsResourceImpl, 'ReactionsResourceImpl', VOID, AbstractResourceImpl, [ReactionsResource], [3, 2, 1]);
  initMetadataForLambda(UsersResourceImpl$UsersResourceImpl$getMe$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(UsersResourceImpl$UsersResourceImpl$getUser$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(UsersResourceImpl$$getMeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(UsersResourceImpl$$getMe$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(UsersResourceImpl$$getUserCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(UsersResourceImpl$$getUser$suspendBridgeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(UsersResourceImpl, 'UsersResourceImpl', VOID, AbstractResourceImpl, [UsersResource], [0, 1]);
  initMetadataForObject(MediaType, 'MediaType');
  //endregion
  var Discord$Companion$instance;
  function Discord$Companion$getInstance() {
    return Discord$Companion$instance;
  }
  var Discord$static_init_state;
  function Discord$static_init() {
    var state = Discord$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Discord);
    }
    Discord$static_init_state = 0;
    try {
      if (Discord$Companion$instance == null)
        new Discord$Companion();
    } catch ($p) {
      var reason = $p;
      Discord$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Discord$Companion() {
    this.DEFAULT_API_HOST = 'https://discord.com/api/v10';
  }
  protoOf(Discord$Companion).k57 = function () {
    return 'https://discord.com/api/v10';
  };
  function Discord() {
  }
  function DiscordException$DiscordException_init_$Init$(e, $this) {
    Exception$Exception_init_$Init$(e, $this);
    DiscordException.call($this);
    return $this;
  }
  function DiscordException$DiscordException_init_$Create$(e) {
    var tmp = DiscordException$DiscordException_init_$Init$(e, objectCreate(protoOf(DiscordException)));
    captureStack(tmp, DiscordException$DiscordException_init_$Create$);
    return tmp;
  }
  function DiscordException$DiscordException_init_$Init$_0(status, body, $this) {
    Exception$Exception_init_$Init$_0('status code: ' + status + ', body: ' + body, $this);
    DiscordException.call($this);
    $this.n57_1 = status;
    $this.o57_1 = body;
    return $this;
  }
  function DiscordException$DiscordException_init_$Create$_0(status, body) {
    var tmp = DiscordException$DiscordException_init_$Init$_0(status, body, objectCreate(protoOf(DiscordException)));
    captureStack(tmp, DiscordException$DiscordException_init_$Create$_0);
    return tmp;
  }
  function DiscordException() {
    captureStack(this, DiscordException);
    this.n57_1 = null;
    this.o57_1 = null;
    this.p57_1 = null;
  }
  var DiscordFactory$instance;
  function DiscordFactory$getInstance() {
    return DiscordFactory$instance;
  }
  function DiscordFactory() {
  }
  protoOf(DiscordFactory).instance = function (token) {
    return new DiscordImpl('https://discord.com/api/v10', token);
  };
  protoOf(DiscordFactory).instanceWithApiHost = function (token, apiHost) {
    return new DiscordImpl(apiHost, token);
  };
  function ChannelsResource() {
  }
  function GatewayResource$getGateway$virtualSuspendBridge($this, $completion) {
    return (new GatewayResource$$getGateway$virtualSuspendBridgeCOROUTINE$($this, $completion)).u8();
  }
  function GatewayResource$$getGateway$virtualSuspendBridgeCOROUTINE$($this, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.h58_1 = $this;
  }
  protoOf(GatewayResource$$getGateway$virtualSuspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (jsIsFunction(this.h58_1.j58)) {
              this.m8_1 = 2;
              suspendResult = this.h58_1.j58(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.h58_1.getGateway(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.i58_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.i58_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.i58_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function GatewayResource() {
  }
  function GuildsResource() {
  }
  function MessagesResource() {
  }
  function ReactionsResource() {
  }
  function UsersResource() {
  }
  function ChannelsCreateDmRequest(recipientId) {
    this.recipientId = recipientId;
  }
  protoOf(ChannelsCreateDmRequest).c5a = function (_set____db54di) {
    this.recipientId = _set____db54di;
  };
  protoOf(ChannelsCreateDmRequest).d5a = function () {
    return this.recipientId;
  };
  function GuildsListRequest() {
    this.before = null;
    this.after = null;
    this.limit = null;
    this.withCounts = null;
  }
  protoOf(GuildsListRequest).e5a = function (_set____db54di) {
    this.before = _set____db54di;
  };
  protoOf(GuildsListRequest).f5a = function () {
    return this.before;
  };
  protoOf(GuildsListRequest).g5a = function (_set____db54di) {
    this.after = _set____db54di;
  };
  protoOf(GuildsListRequest).h5a = function () {
    return this.after;
  };
  protoOf(GuildsListRequest).i5a = function (_set____db54di) {
    this.limit = _set____db54di;
  };
  protoOf(GuildsListRequest).j5a = function () {
    return this.limit;
  };
  protoOf(GuildsListRequest).k5a = function (_set____db54di) {
    this.withCounts = _set____db54di;
  };
  protoOf(GuildsListRequest).l5a = function () {
    return this.withCounts;
  };
  function MessagesCreateRequest(channelId) {
    this.channelId = channelId;
    this.content = null;
    this.tts = null;
    this.replyMessageId = null;
    this.files = null;
  }
  protoOf(MessagesCreateRequest).m5a = function (_set____db54di) {
    this.channelId = _set____db54di;
  };
  protoOf(MessagesCreateRequest).n5a = function () {
    return this.channelId;
  };
  protoOf(MessagesCreateRequest).o5a = function (_set____db54di) {
    this.content = _set____db54di;
  };
  protoOf(MessagesCreateRequest).p1b = function () {
    return this.content;
  };
  protoOf(MessagesCreateRequest).p5a = function (_set____db54di) {
    this.tts = _set____db54di;
  };
  protoOf(MessagesCreateRequest).q5a = function () {
    return this.tts;
  };
  protoOf(MessagesCreateRequest).r5a = function (_set____db54di) {
    this.replyMessageId = _set____db54di;
  };
  protoOf(MessagesCreateRequest).s5a = function () {
    return this.replyMessageId;
  };
  protoOf(MessagesCreateRequest).t5a = function (_set____db54di) {
    this.files = _set____db54di;
  };
  protoOf(MessagesCreateRequest).u5a = function () {
    return this.files;
  };
  function MessagesEditRequest(channelId, messageId) {
    this.channelId = channelId;
    this.messageId = messageId;
    this.content = null;
  }
  protoOf(MessagesEditRequest).m5a = function (_set____db54di) {
    this.channelId = _set____db54di;
  };
  protoOf(MessagesEditRequest).n5a = function () {
    return this.channelId;
  };
  protoOf(MessagesEditRequest).v5a = function (_set____db54di) {
    this.messageId = _set____db54di;
  };
  protoOf(MessagesEditRequest).w5a = function () {
    return this.messageId;
  };
  protoOf(MessagesEditRequest).o5a = function (_set____db54di) {
    this.content = _set____db54di;
  };
  protoOf(MessagesEditRequest).p1b = function () {
    return this.content;
  };
  function MessagesListRequest(channelId) {
    this.channelId = channelId;
    this.limit = null;
    this.around = null;
    this.before = null;
    this.after = null;
  }
  protoOf(MessagesListRequest).m5a = function (_set____db54di) {
    this.channelId = _set____db54di;
  };
  protoOf(MessagesListRequest).n5a = function () {
    return this.channelId;
  };
  protoOf(MessagesListRequest).i5a = function (_set____db54di) {
    this.limit = _set____db54di;
  };
  protoOf(MessagesListRequest).j5a = function () {
    return this.limit;
  };
  protoOf(MessagesListRequest).x5a = function (_set____db54di) {
    this.around = _set____db54di;
  };
  protoOf(MessagesListRequest).y5a = function () {
    return this.around;
  };
  protoOf(MessagesListRequest).e5a = function (_set____db54di) {
    this.before = _set____db54di;
  };
  protoOf(MessagesListRequest).f5a = function () {
    return this.before;
  };
  protoOf(MessagesListRequest).g5a = function (_set____db54di) {
    this.after = _set____db54di;
  };
  protoOf(MessagesListRequest).h5a = function () {
    return this.after;
  };
  var GatewayResponse$Companion$instance;
  var GatewayResponse$$serializer$instance;
  function GatewayResponse$$serializer$getInstance() {
    if (GatewayResponse$$serializer$instance == null)
      new GatewayResponse$$serializer();
    return GatewayResponse$$serializer$instance;
  }
  function GatewayResponse$Companion() {
  }
  function GatewayResponse$$serializer() {
    GatewayResponse$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.api.response.gateway.GatewayResponse', this, 1);
    tmp0_serialDesc.oy('url', true);
    this.z5a_1 = tmp0_serialDesc;
  }
  protoOf(GatewayResponse$$serializer).a5b = function (encoder, value) {
    var tmp0_desc = this.z5a_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.url == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.url);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(GatewayResponse$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.a5b(encoder, tmp instanceof GatewayResponse ? tmp : THROW_CCE());
  };
  protoOf(GatewayResponse$$serializer).fo = function (decoder) {
    var tmp0_desc = this.z5a_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_input = decoder.fr(tmp0_desc);
    if (tmp5_input.vr()) {
      tmp4_local0 = tmp5_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp5_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp5_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp5_input.gr(tmp0_desc);
    return GatewayResponse$GatewayResponse_init_$Create$(tmp3_bitMask0, tmp4_local0, null);
  };
  protoOf(GatewayResponse$$serializer).do = function () {
    return this.z5a_1;
  };
  protoOf(GatewayResponse$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance())];
  };
  function GatewayResponse$GatewayResponse_init_$Init$(seen0, url, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, GatewayResponse$$serializer$getInstance().z5a_1);
    }
    if (0 === (seen0 & 1))
      $this.url = null;
    else
      $this.url = url;
    return $this;
  }
  function GatewayResponse$GatewayResponse_init_$Create$(seen0, url, serializationConstructorMarker) {
    return GatewayResponse$GatewayResponse_init_$Init$(seen0, url, serializationConstructorMarker, objectCreate(protoOf(GatewayResponse)));
  }
  function GatewayResponse() {
    this.url = null;
  }
  protoOf(GatewayResponse).b5b = function (_set____db54di) {
    this.url = _set____db54di;
  };
  protoOf(GatewayResponse).p3w = function () {
    return this.url;
  };
  var Attachment$Companion$instance;
  var Attachment$$serializer$instance;
  function Attachment$$serializer$getInstance() {
    if (Attachment$$serializer$instance == null)
      new Attachment$$serializer();
    return Attachment$$serializer$instance;
  }
  function Attachment$Companion() {
  }
  function Attachment$$serializer() {
    Attachment$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.Attachment', this, 12);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('filename', true);
    tmp0_serialDesc.oy('description', true);
    tmp0_serialDesc.oy('contentType', true);
    tmp0_serialDesc.oy('size', true);
    tmp0_serialDesc.oy('url', true);
    tmp0_serialDesc.oy('proxyUrl', true);
    tmp0_serialDesc.oy('height', true);
    tmp0_serialDesc.oy('width', true);
    tmp0_serialDesc.oy('ephemeral', true);
    tmp0_serialDesc.oy('durationSecs', true);
    tmp0_serialDesc.oy('waveform', true);
    this.c5b_1 = tmp0_serialDesc;
  }
  protoOf(Attachment$$serializer).d5b = function (encoder, value) {
    var tmp0_desc = this.c5b_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.filename == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.filename);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.description == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.description);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.contentType == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.contentType);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.size == null)) {
      tmp1_output.ys(tmp0_desc, 4, IntSerializer$getInstance(), value.size);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.url == null)) {
      tmp1_output.ys(tmp0_desc, 5, StringSerializer$getInstance(), value.url);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.proxyUrl == null)) {
      tmp1_output.ys(tmp0_desc, 6, StringSerializer$getInstance(), value.proxyUrl);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.height == null)) {
      tmp1_output.ys(tmp0_desc, 7, IntSerializer$getInstance(), value.height);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.width == null)) {
      tmp1_output.ys(tmp0_desc, 8, IntSerializer$getInstance(), value.width);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !(value.ephemeral == null)) {
      tmp1_output.ys(tmp0_desc, 9, BooleanSerializer$getInstance(), value.ephemeral);
    }
    if (tmp1_output.ct(tmp0_desc, 10) ? true : !(value.durationSecs == null)) {
      tmp1_output.ys(tmp0_desc, 10, DoubleSerializer$getInstance(), value.durationSecs);
    }
    if (tmp1_output.ct(tmp0_desc, 11) ? true : !(value.waveform == null)) {
      tmp1_output.ys(tmp0_desc, 11, StringSerializer$getInstance(), value.waveform);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(Attachment$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.d5b(encoder, tmp instanceof Attachment ? tmp : THROW_CCE());
  };
  protoOf(Attachment$$serializer).fo = function (decoder) {
    var tmp0_desc = this.c5b_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_local10 = null;
    var tmp15_local11 = null;
    var tmp16_input = decoder.fr(tmp0_desc);
    if (tmp16_input.vr()) {
      tmp4_local0 = tmp16_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp16_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp16_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp16_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp16_input.tr(tmp0_desc, 4, IntSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp16_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp16_input.tr(tmp0_desc, 6, StringSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp16_input.tr(tmp0_desc, 7, IntSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp16_input.tr(tmp0_desc, 8, IntSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp16_input.tr(tmp0_desc, 9, BooleanSerializer$getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
      tmp14_local10 = tmp16_input.tr(tmp0_desc, 10, DoubleSerializer$getInstance(), tmp14_local10);
      tmp3_bitMask0 = tmp3_bitMask0 | 1024;
      tmp15_local11 = tmp16_input.tr(tmp0_desc, 11, StringSerializer$getInstance(), tmp15_local11);
      tmp3_bitMask0 = tmp3_bitMask0 | 2048;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp16_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp16_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp16_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp16_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp16_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp16_input.tr(tmp0_desc, 4, IntSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp16_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp16_input.tr(tmp0_desc, 6, StringSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp16_input.tr(tmp0_desc, 7, IntSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp16_input.tr(tmp0_desc, 8, IntSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp16_input.tr(tmp0_desc, 9, BooleanSerializer$getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          case 10:
            tmp14_local10 = tmp16_input.tr(tmp0_desc, 10, DoubleSerializer$getInstance(), tmp14_local10);
            tmp3_bitMask0 = tmp3_bitMask0 | 1024;
            break;
          case 11:
            tmp15_local11 = tmp16_input.tr(tmp0_desc, 11, StringSerializer$getInstance(), tmp15_local11);
            tmp3_bitMask0 = tmp3_bitMask0 | 2048;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp16_input.gr(tmp0_desc);
    return Attachment$Attachment_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, tmp14_local10, tmp15_local11, null);
  };
  protoOf(Attachment$$serializer).do = function () {
    return this.c5b_1;
  };
  protoOf(Attachment$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(DoubleSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function Attachment$Attachment_init_$Init$(seen0, id, filename, description, contentType, size, url, proxyUrl, height, width, ephemeral, durationSecs, waveform, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Attachment$$serializer$getInstance().c5b_1);
    }
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.filename = null;
    else
      $this.filename = filename;
    if (0 === (seen0 & 4))
      $this.description = null;
    else
      $this.description = description;
    if (0 === (seen0 & 8))
      $this.contentType = null;
    else
      $this.contentType = contentType;
    if (0 === (seen0 & 16))
      $this.size = null;
    else
      $this.size = size;
    if (0 === (seen0 & 32))
      $this.url = null;
    else
      $this.url = url;
    if (0 === (seen0 & 64))
      $this.proxyUrl = null;
    else
      $this.proxyUrl = proxyUrl;
    if (0 === (seen0 & 128))
      $this.height = null;
    else
      $this.height = height;
    if (0 === (seen0 & 256))
      $this.width = null;
    else
      $this.width = width;
    if (0 === (seen0 & 512))
      $this.ephemeral = null;
    else
      $this.ephemeral = ephemeral;
    if (0 === (seen0 & 1024))
      $this.durationSecs = null;
    else
      $this.durationSecs = durationSecs;
    if (0 === (seen0 & 2048))
      $this.waveform = null;
    else
      $this.waveform = waveform;
    return $this;
  }
  function Attachment$Attachment_init_$Create$(seen0, id, filename, description, contentType, size, url, proxyUrl, height, width, ephemeral, durationSecs, waveform, serializationConstructorMarker) {
    return Attachment$Attachment_init_$Init$(seen0, id, filename, description, contentType, size, url, proxyUrl, height, width, ephemeral, durationSecs, waveform, serializationConstructorMarker, objectCreate(protoOf(Attachment)));
  }
  function Attachment() {
    this.id = null;
    this.filename = null;
    this.description = null;
    this.contentType = null;
    this.size = null;
    this.url = null;
    this.proxyUrl = null;
    this.height = null;
    this.width = null;
    this.ephemeral = null;
    this.durationSecs = null;
    this.waveform = null;
  }
  protoOf(Attachment).e5b = function (_set____db54di) {
    this.id = _set____db54di;
  };
  protoOf(Attachment).f5b = function () {
    return this.id;
  };
  protoOf(Attachment).g5b = function (_set____db54di) {
    this.filename = _set____db54di;
  };
  protoOf(Attachment).h5b = function () {
    return this.filename;
  };
  protoOf(Attachment).i5b = function (_set____db54di) {
    this.description = _set____db54di;
  };
  protoOf(Attachment).j5b = function () {
    return this.description;
  };
  protoOf(Attachment).k5b = function (_set____db54di) {
    this.contentType = _set____db54di;
  };
  protoOf(Attachment).x3a = function () {
    return this.contentType;
  };
  protoOf(Attachment).l5b = function (_set____db54di) {
    this.size = _set____db54di;
  };
  protoOf(Attachment).e1 = function () {
    return this.size;
  };
  protoOf(Attachment).b5b = function (_set____db54di) {
    this.url = _set____db54di;
  };
  protoOf(Attachment).p3w = function () {
    return this.url;
  };
  protoOf(Attachment).m5b = function (_set____db54di) {
    this.proxyUrl = _set____db54di;
  };
  protoOf(Attachment).n5b = function () {
    return this.proxyUrl;
  };
  protoOf(Attachment).o5b = function (_set____db54di) {
    this.height = _set____db54di;
  };
  protoOf(Attachment).p5b = function () {
    return this.height;
  };
  protoOf(Attachment).q5b = function (_set____db54di) {
    this.width = _set____db54di;
  };
  protoOf(Attachment).r5b = function () {
    return this.width;
  };
  protoOf(Attachment).s5b = function (_set____db54di) {
    this.ephemeral = _set____db54di;
  };
  protoOf(Attachment).t5b = function () {
    return this.ephemeral;
  };
  protoOf(Attachment).u5b = function (_set____db54di) {
    this.durationSecs = _set____db54di;
  };
  protoOf(Attachment).v5b = function () {
    return this.durationSecs;
  };
  protoOf(Attachment).w5b = function (_set____db54di) {
    this.waveform = _set____db54di;
  };
  protoOf(Attachment).x5b = function () {
    return this.waveform;
  };
  var Channel$Companion$instance;
  function Channel$Companion$getInstance() {
    Channel$static_init();
    return Channel$Companion$instance;
  }
  function Channel$Companion$Channel$Companion$$childSerializers$_anonymous__7qejds() {
    return new ReferenceArraySerializer(getKClass(User), User$$serializer$getInstance());
  }
  var Channel$$serializer$instance;
  function Channel$$serializer$getInstance() {
    if (Channel$$serializer$instance == null)
      new Channel$$serializer();
    return Channel$$serializer$instance;
  }
  var Channel$static_init_state;
  function Channel$static_init() {
    var state = Channel$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Channel);
    }
    Channel$static_init_state = 0;
    try {
      if (Channel$Companion$instance == null)
        new Channel$Companion();
    } catch ($p) {
      var reason = $p;
      Channel$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Channel$Companion() {
    Channel$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.y5b_1 = [null, null, null, null, null, null, null, null, null, null, null, lazy(tmp, Channel$Companion$Channel$Companion$$childSerializers$_anonymous__7qejds), null, null, null, null];
  }
  function Channel$$serializer() {
    Channel$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.Channel', this, 16);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('guildId', true);
    tmp0_serialDesc.oy('position', true);
    tmp0_serialDesc.oy('name', true);
    tmp0_serialDesc.oy('topic', true);
    tmp0_serialDesc.oy('nsfw', true);
    tmp0_serialDesc.oy('lastMessageId', true);
    tmp0_serialDesc.oy('bitrate', true);
    tmp0_serialDesc.oy('userLimit', true);
    tmp0_serialDesc.oy('rateLimitPerUser', true);
    tmp0_serialDesc.oy('recipients', true);
    tmp0_serialDesc.oy('icon', true);
    tmp0_serialDesc.oy('ownerId', true);
    tmp0_serialDesc.oy('parentId', true);
    tmp0_serialDesc.oy('lastPinTimestamp', true);
    this.z5b_1 = tmp0_serialDesc;
  }
  protoOf(Channel$$serializer).a5c = function (encoder, value) {
    var tmp0_desc = this.z5b_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = Channel$Companion$getInstance().y5b_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.type == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.type);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.guildId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.guildId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.position == null)) {
      tmp1_output.ys(tmp0_desc, 3, IntSerializer$getInstance(), value.position);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.name == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.name);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.topic == null)) {
      tmp1_output.ys(tmp0_desc, 5, StringSerializer$getInstance(), value.topic);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.nsfw == null)) {
      tmp1_output.ys(tmp0_desc, 6, BooleanSerializer$getInstance(), value.nsfw);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.lastMessageId == null)) {
      tmp1_output.ys(tmp0_desc, 7, StringSerializer$getInstance(), value.lastMessageId);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.bitrate == null)) {
      tmp1_output.ys(tmp0_desc, 8, IntSerializer$getInstance(), value.bitrate);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !(value.userLimit == null)) {
      tmp1_output.ys(tmp0_desc, 9, IntSerializer$getInstance(), value.userLimit);
    }
    if (tmp1_output.ct(tmp0_desc, 10) ? true : !(value.rateLimitPerUser == null)) {
      tmp1_output.ys(tmp0_desc, 10, IntSerializer$getInstance(), value.rateLimitPerUser);
    }
    if (tmp1_output.ct(tmp0_desc, 11) ? true : !contentDeepEquals(value.recipients, null)) {
      tmp1_output.ys(tmp0_desc, 11, tmp2_cached[11].n1(), value.recipients);
    }
    if (tmp1_output.ct(tmp0_desc, 12) ? true : !(value.icon == null)) {
      tmp1_output.ys(tmp0_desc, 12, StringSerializer$getInstance(), value.icon);
    }
    if (tmp1_output.ct(tmp0_desc, 13) ? true : !(value.ownerId == null)) {
      tmp1_output.ys(tmp0_desc, 13, StringSerializer$getInstance(), value.ownerId);
    }
    if (tmp1_output.ct(tmp0_desc, 14) ? true : !(value.parentId == null)) {
      tmp1_output.ys(tmp0_desc, 14, StringSerializer$getInstance(), value.parentId);
    }
    if (tmp1_output.ct(tmp0_desc, 15) ? true : !(value.lastPinTimestamp == null)) {
      tmp1_output.ys(tmp0_desc, 15, StringSerializer$getInstance(), value.lastPinTimestamp);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(Channel$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.a5c(encoder, tmp instanceof Channel ? tmp : THROW_CCE());
  };
  protoOf(Channel$$serializer).fo = function (decoder) {
    var tmp0_desc = this.z5b_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_local10 = null;
    var tmp15_local11 = null;
    var tmp16_local12 = null;
    var tmp17_local13 = null;
    var tmp18_local14 = null;
    var tmp19_local15 = null;
    var tmp20_input = decoder.fr(tmp0_desc);
    var tmp21_cached = Channel$Companion$getInstance().y5b_1;
    if (tmp20_input.vr()) {
      tmp4_local0 = tmp20_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp20_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp20_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp20_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp20_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp20_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp20_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp20_input.tr(tmp0_desc, 7, StringSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp20_input.tr(tmp0_desc, 8, IntSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp20_input.tr(tmp0_desc, 9, IntSerializer$getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
      tmp14_local10 = tmp20_input.tr(tmp0_desc, 10, IntSerializer$getInstance(), tmp14_local10);
      tmp3_bitMask0 = tmp3_bitMask0 | 1024;
      tmp15_local11 = tmp20_input.tr(tmp0_desc, 11, tmp21_cached[11].n1(), tmp15_local11);
      tmp3_bitMask0 = tmp3_bitMask0 | 2048;
      tmp16_local12 = tmp20_input.tr(tmp0_desc, 12, StringSerializer$getInstance(), tmp16_local12);
      tmp3_bitMask0 = tmp3_bitMask0 | 4096;
      tmp17_local13 = tmp20_input.tr(tmp0_desc, 13, StringSerializer$getInstance(), tmp17_local13);
      tmp3_bitMask0 = tmp3_bitMask0 | 8192;
      tmp18_local14 = tmp20_input.tr(tmp0_desc, 14, StringSerializer$getInstance(), tmp18_local14);
      tmp3_bitMask0 = tmp3_bitMask0 | 16384;
      tmp19_local15 = tmp20_input.tr(tmp0_desc, 15, StringSerializer$getInstance(), tmp19_local15);
      tmp3_bitMask0 = tmp3_bitMask0 | 32768;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp20_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp20_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp20_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp20_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp20_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp20_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp20_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp20_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp20_input.tr(tmp0_desc, 7, StringSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp20_input.tr(tmp0_desc, 8, IntSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp20_input.tr(tmp0_desc, 9, IntSerializer$getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          case 10:
            tmp14_local10 = tmp20_input.tr(tmp0_desc, 10, IntSerializer$getInstance(), tmp14_local10);
            tmp3_bitMask0 = tmp3_bitMask0 | 1024;
            break;
          case 11:
            tmp15_local11 = tmp20_input.tr(tmp0_desc, 11, tmp21_cached[11].n1(), tmp15_local11);
            tmp3_bitMask0 = tmp3_bitMask0 | 2048;
            break;
          case 12:
            tmp16_local12 = tmp20_input.tr(tmp0_desc, 12, StringSerializer$getInstance(), tmp16_local12);
            tmp3_bitMask0 = tmp3_bitMask0 | 4096;
            break;
          case 13:
            tmp17_local13 = tmp20_input.tr(tmp0_desc, 13, StringSerializer$getInstance(), tmp17_local13);
            tmp3_bitMask0 = tmp3_bitMask0 | 8192;
            break;
          case 14:
            tmp18_local14 = tmp20_input.tr(tmp0_desc, 14, StringSerializer$getInstance(), tmp18_local14);
            tmp3_bitMask0 = tmp3_bitMask0 | 16384;
            break;
          case 15:
            tmp19_local15 = tmp20_input.tr(tmp0_desc, 15, StringSerializer$getInstance(), tmp19_local15);
            tmp3_bitMask0 = tmp3_bitMask0 | 32768;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp20_input.gr(tmp0_desc);
    return Channel$Channel_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, tmp14_local10, tmp15_local11, tmp16_local12, tmp17_local13, tmp18_local14, tmp19_local15, null);
  };
  protoOf(Channel$$serializer).do = function () {
    return this.z5b_1;
  };
  protoOf(Channel$$serializer).dz = function () {
    var tmp0_cached = Channel$Companion$getInstance().y5b_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(tmp0_cached[11].n1()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function Channel$Channel_init_$Init$(seen0, id, type, guildId, position, name, topic, nsfw, lastMessageId, bitrate, userLimit, rateLimitPerUser, recipients, icon, ownerId, parentId, lastPinTimestamp, serializationConstructorMarker, $this) {
    Channel$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Channel$$serializer$getInstance().z5b_1);
    }
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.type = null;
    else
      $this.type = type;
    if (0 === (seen0 & 4))
      $this.guildId = null;
    else
      $this.guildId = guildId;
    if (0 === (seen0 & 8))
      $this.position = null;
    else
      $this.position = position;
    if (0 === (seen0 & 16))
      $this.name = null;
    else
      $this.name = name;
    if (0 === (seen0 & 32))
      $this.topic = null;
    else
      $this.topic = topic;
    if (0 === (seen0 & 64))
      $this.nsfw = null;
    else
      $this.nsfw = nsfw;
    if (0 === (seen0 & 128))
      $this.lastMessageId = null;
    else
      $this.lastMessageId = lastMessageId;
    if (0 === (seen0 & 256))
      $this.bitrate = null;
    else
      $this.bitrate = bitrate;
    if (0 === (seen0 & 512))
      $this.userLimit = null;
    else
      $this.userLimit = userLimit;
    if (0 === (seen0 & 1024))
      $this.rateLimitPerUser = null;
    else
      $this.rateLimitPerUser = rateLimitPerUser;
    if (0 === (seen0 & 2048))
      $this.recipients = null;
    else
      $this.recipients = recipients;
    if (0 === (seen0 & 4096))
      $this.icon = null;
    else
      $this.icon = icon;
    if (0 === (seen0 & 8192))
      $this.ownerId = null;
    else
      $this.ownerId = ownerId;
    if (0 === (seen0 & 16384))
      $this.parentId = null;
    else
      $this.parentId = parentId;
    if (0 === (seen0 & 32768))
      $this.lastPinTimestamp = null;
    else
      $this.lastPinTimestamp = lastPinTimestamp;
    return $this;
  }
  function Channel$Channel_init_$Create$(seen0, id, type, guildId, position, name, topic, nsfw, lastMessageId, bitrate, userLimit, rateLimitPerUser, recipients, icon, ownerId, parentId, lastPinTimestamp, serializationConstructorMarker) {
    return Channel$Channel_init_$Init$(seen0, id, type, guildId, position, name, topic, nsfw, lastMessageId, bitrate, userLimit, rateLimitPerUser, recipients, icon, ownerId, parentId, lastPinTimestamp, serializationConstructorMarker, objectCreate(protoOf(Channel)));
  }
  function Channel() {
    Channel$Companion$getInstance();
    Channel$static_init();
    this.id = null;
    this.type = null;
    this.guildId = null;
    this.position = null;
    this.name = null;
    this.topic = null;
    this.nsfw = null;
    this.lastMessageId = null;
    this.bitrate = null;
    this.userLimit = null;
    this.rateLimitPerUser = null;
    this.recipients = null;
    this.icon = null;
    this.ownerId = null;
    this.parentId = null;
    this.lastPinTimestamp = null;
  }
  protoOf(Channel).e5b = function (_set____db54di) {
    this.id = _set____db54di;
  };
  protoOf(Channel).f5b = function () {
    return this.id;
  };
  protoOf(Channel).b5c = function (_set____db54di) {
    this.type = _set____db54di;
  };
  protoOf(Channel).c5c = function () {
    return this.type;
  };
  protoOf(Channel).d5c = function (_set____db54di) {
    this.guildId = _set____db54di;
  };
  protoOf(Channel).e5c = function () {
    return this.guildId;
  };
  protoOf(Channel).f5c = function (_set____db54di) {
    this.position = _set____db54di;
  };
  protoOf(Channel).g5c = function () {
    return this.position;
  };
  protoOf(Channel).h5c = function (_set____db54di) {
    this.name = _set____db54di;
  };
  protoOf(Channel).m = function () {
    return this.name;
  };
  protoOf(Channel).i5c = function (_set____db54di) {
    this.topic = _set____db54di;
  };
  protoOf(Channel).j5c = function () {
    return this.topic;
  };
  protoOf(Channel).k5c = function (_set____db54di) {
    this.nsfw = _set____db54di;
  };
  protoOf(Channel).l5c = function () {
    return this.nsfw;
  };
  protoOf(Channel).m5c = function (_set____db54di) {
    this.lastMessageId = _set____db54di;
  };
  protoOf(Channel).n5c = function () {
    return this.lastMessageId;
  };
  protoOf(Channel).o5c = function (_set____db54di) {
    this.bitrate = _set____db54di;
  };
  protoOf(Channel).p5c = function () {
    return this.bitrate;
  };
  protoOf(Channel).q5c = function (_set____db54di) {
    this.userLimit = _set____db54di;
  };
  protoOf(Channel).r5c = function () {
    return this.userLimit;
  };
  protoOf(Channel).s5c = function (_set____db54di) {
    this.rateLimitPerUser = _set____db54di;
  };
  protoOf(Channel).t5c = function () {
    return this.rateLimitPerUser;
  };
  protoOf(Channel).u5c = function (_set____db54di) {
    this.recipients = _set____db54di;
  };
  protoOf(Channel).v5c = function () {
    return this.recipients;
  };
  protoOf(Channel).w5c = function (_set____db54di) {
    this.icon = _set____db54di;
  };
  protoOf(Channel).x5c = function () {
    return this.icon;
  };
  protoOf(Channel).y5c = function (_set____db54di) {
    this.ownerId = _set____db54di;
  };
  protoOf(Channel).z5c = function () {
    return this.ownerId;
  };
  protoOf(Channel).a5d = function (_set____db54di) {
    this.parentId = _set____db54di;
  };
  protoOf(Channel).b5d = function () {
    return this.parentId;
  };
  protoOf(Channel).c5d = function (_set____db54di) {
    this.lastPinTimestamp = _set____db54di;
  };
  protoOf(Channel).d5d = function () {
    return this.lastPinTimestamp;
  };
  var Embed$Companion$instance;
  function Embed$Companion$getInstance() {
    Embed$static_init();
    return Embed$Companion$instance;
  }
  function Embed$Companion$Embed$Companion$$childSerializers$_anonymous__emhnas() {
    return new ReferenceArraySerializer(getKClass(EmbedField), EmbedField$$serializer$getInstance());
  }
  var Embed$$serializer$instance;
  function Embed$$serializer$getInstance() {
    if (Embed$$serializer$instance == null)
      new Embed$$serializer();
    return Embed$$serializer$instance;
  }
  var Embed$static_init_state;
  function Embed$static_init() {
    var state = Embed$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Embed);
    }
    Embed$static_init_state = 0;
    try {
      if (Embed$Companion$instance == null)
        new Embed$Companion();
    } catch ($p) {
      var reason = $p;
      Embed$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Embed$Companion() {
    Embed$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.e5d_1 = [null, null, null, null, null, null, null, null, null, null, null, null, lazy(tmp, Embed$Companion$Embed$Companion$$childSerializers$_anonymous__emhnas), null];
  }
  function Embed$$serializer() {
    Embed$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.Embed', this, 14);
    tmp0_serialDesc.oy('title', true);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('description', true);
    tmp0_serialDesc.oy('url', true);
    tmp0_serialDesc.oy('timestamp', true);
    tmp0_serialDesc.oy('color', true);
    tmp0_serialDesc.oy('footer', true);
    tmp0_serialDesc.oy('image', true);
    tmp0_serialDesc.oy('thumbnail', true);
    tmp0_serialDesc.oy('video', true);
    tmp0_serialDesc.oy('provider', true);
    tmp0_serialDesc.oy('author', true);
    tmp0_serialDesc.oy('fields', true);
    tmp0_serialDesc.oy('contentScanVersion', true);
    this.f5d_1 = tmp0_serialDesc;
  }
  protoOf(Embed$$serializer).g5d = function (encoder, value) {
    var tmp0_desc = this.f5d_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = Embed$Companion$getInstance().e5d_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.title == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.title);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.type == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.type);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.description == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.description);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.url == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.url);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.timestamp == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.timestamp);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.color == null)) {
      tmp1_output.ys(tmp0_desc, 5, IntSerializer$getInstance(), value.color);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.footer == null)) {
      tmp1_output.ys(tmp0_desc, 6, EmbedFooter$$serializer$getInstance(), value.footer);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.image == null)) {
      tmp1_output.ys(tmp0_desc, 7, EmbedMedia$$serializer$getInstance(), value.image);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.thumbnail == null)) {
      tmp1_output.ys(tmp0_desc, 8, EmbedMedia$$serializer$getInstance(), value.thumbnail);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !(value.video == null)) {
      tmp1_output.ys(tmp0_desc, 9, EmbedMedia$$serializer$getInstance(), value.video);
    }
    if (tmp1_output.ct(tmp0_desc, 10) ? true : !(value.provider == null)) {
      tmp1_output.ys(tmp0_desc, 10, EmbedProvider$$serializer$getInstance(), value.provider);
    }
    if (tmp1_output.ct(tmp0_desc, 11) ? true : !(value.author == null)) {
      tmp1_output.ys(tmp0_desc, 11, EmbedAuthor$$serializer$getInstance(), value.author);
    }
    if (tmp1_output.ct(tmp0_desc, 12) ? true : !contentDeepEquals(value.fields, null)) {
      tmp1_output.ys(tmp0_desc, 12, tmp2_cached[12].n1(), value.fields);
    }
    if (tmp1_output.ct(tmp0_desc, 13) ? true : !(value.contentScanVersion == null)) {
      tmp1_output.ys(tmp0_desc, 13, IntSerializer$getInstance(), value.contentScanVersion);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(Embed$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.g5d(encoder, tmp instanceof Embed ? tmp : THROW_CCE());
  };
  protoOf(Embed$$serializer).fo = function (decoder) {
    var tmp0_desc = this.f5d_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_local10 = null;
    var tmp15_local11 = null;
    var tmp16_local12 = null;
    var tmp17_local13 = null;
    var tmp18_input = decoder.fr(tmp0_desc);
    var tmp19_cached = Embed$Companion$getInstance().e5d_1;
    if (tmp18_input.vr()) {
      tmp4_local0 = tmp18_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp18_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp18_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp18_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp18_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp18_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp18_input.tr(tmp0_desc, 6, EmbedFooter$$serializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp18_input.tr(tmp0_desc, 7, EmbedMedia$$serializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp18_input.tr(tmp0_desc, 8, EmbedMedia$$serializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp18_input.tr(tmp0_desc, 9, EmbedMedia$$serializer$getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
      tmp14_local10 = tmp18_input.tr(tmp0_desc, 10, EmbedProvider$$serializer$getInstance(), tmp14_local10);
      tmp3_bitMask0 = tmp3_bitMask0 | 1024;
      tmp15_local11 = tmp18_input.tr(tmp0_desc, 11, EmbedAuthor$$serializer$getInstance(), tmp15_local11);
      tmp3_bitMask0 = tmp3_bitMask0 | 2048;
      tmp16_local12 = tmp18_input.tr(tmp0_desc, 12, tmp19_cached[12].n1(), tmp16_local12);
      tmp3_bitMask0 = tmp3_bitMask0 | 4096;
      tmp17_local13 = tmp18_input.tr(tmp0_desc, 13, IntSerializer$getInstance(), tmp17_local13);
      tmp3_bitMask0 = tmp3_bitMask0 | 8192;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp18_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp18_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp18_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp18_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp18_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp18_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp18_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp18_input.tr(tmp0_desc, 6, EmbedFooter$$serializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp18_input.tr(tmp0_desc, 7, EmbedMedia$$serializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp18_input.tr(tmp0_desc, 8, EmbedMedia$$serializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp18_input.tr(tmp0_desc, 9, EmbedMedia$$serializer$getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          case 10:
            tmp14_local10 = tmp18_input.tr(tmp0_desc, 10, EmbedProvider$$serializer$getInstance(), tmp14_local10);
            tmp3_bitMask0 = tmp3_bitMask0 | 1024;
            break;
          case 11:
            tmp15_local11 = tmp18_input.tr(tmp0_desc, 11, EmbedAuthor$$serializer$getInstance(), tmp15_local11);
            tmp3_bitMask0 = tmp3_bitMask0 | 2048;
            break;
          case 12:
            tmp16_local12 = tmp18_input.tr(tmp0_desc, 12, tmp19_cached[12].n1(), tmp16_local12);
            tmp3_bitMask0 = tmp3_bitMask0 | 4096;
            break;
          case 13:
            tmp17_local13 = tmp18_input.tr(tmp0_desc, 13, IntSerializer$getInstance(), tmp17_local13);
            tmp3_bitMask0 = tmp3_bitMask0 | 8192;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp18_input.gr(tmp0_desc);
    return Embed$Embed_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, tmp14_local10, tmp15_local11, tmp16_local12, tmp17_local13, null);
  };
  protoOf(Embed$$serializer).do = function () {
    return this.f5d_1;
  };
  protoOf(Embed$$serializer).dz = function () {
    var tmp0_cached = Embed$Companion$getInstance().e5d_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(EmbedFooter$$serializer$getInstance()), get_nullable(EmbedMedia$$serializer$getInstance()), get_nullable(EmbedMedia$$serializer$getInstance()), get_nullable(EmbedMedia$$serializer$getInstance()), get_nullable(EmbedProvider$$serializer$getInstance()), get_nullable(EmbedAuthor$$serializer$getInstance()), get_nullable(tmp0_cached[12].n1()), get_nullable(IntSerializer$getInstance())];
  };
  function Embed$Embed_init_$Init$(seen0, title, type, description, url, timestamp, color, footer, image, thumbnail, video, provider, author, fields, contentScanVersion, serializationConstructorMarker, $this) {
    Embed$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Embed$$serializer$getInstance().f5d_1);
    }
    if (0 === (seen0 & 1))
      $this.title = null;
    else
      $this.title = title;
    if (0 === (seen0 & 2))
      $this.type = null;
    else
      $this.type = type;
    if (0 === (seen0 & 4))
      $this.description = null;
    else
      $this.description = description;
    if (0 === (seen0 & 8))
      $this.url = null;
    else
      $this.url = url;
    if (0 === (seen0 & 16))
      $this.timestamp = null;
    else
      $this.timestamp = timestamp;
    if (0 === (seen0 & 32))
      $this.color = null;
    else
      $this.color = color;
    if (0 === (seen0 & 64))
      $this.footer = null;
    else
      $this.footer = footer;
    if (0 === (seen0 & 128))
      $this.image = null;
    else
      $this.image = image;
    if (0 === (seen0 & 256))
      $this.thumbnail = null;
    else
      $this.thumbnail = thumbnail;
    if (0 === (seen0 & 512))
      $this.video = null;
    else
      $this.video = video;
    if (0 === (seen0 & 1024))
      $this.provider = null;
    else
      $this.provider = provider;
    if (0 === (seen0 & 2048))
      $this.author = null;
    else
      $this.author = author;
    if (0 === (seen0 & 4096))
      $this.fields = null;
    else
      $this.fields = fields;
    if (0 === (seen0 & 8192))
      $this.contentScanVersion = null;
    else
      $this.contentScanVersion = contentScanVersion;
    return $this;
  }
  function Embed$Embed_init_$Create$(seen0, title, type, description, url, timestamp, color, footer, image, thumbnail, video, provider, author, fields, contentScanVersion, serializationConstructorMarker) {
    return Embed$Embed_init_$Init$(seen0, title, type, description, url, timestamp, color, footer, image, thumbnail, video, provider, author, fields, contentScanVersion, serializationConstructorMarker, objectCreate(protoOf(Embed)));
  }
  function Embed() {
    Embed$Companion$getInstance();
    Embed$static_init();
    this.title = null;
    this.type = null;
    this.description = null;
    this.url = null;
    this.timestamp = null;
    this.color = null;
    this.footer = null;
    this.image = null;
    this.thumbnail = null;
    this.video = null;
    this.provider = null;
    this.author = null;
    this.fields = null;
    this.contentScanVersion = null;
  }
  protoOf(Embed).h5d = function (_set____db54di) {
    this.title = _set____db54di;
  };
  protoOf(Embed).i5d = function () {
    return this.title;
  };
  protoOf(Embed).j5d = function (_set____db54di) {
    this.type = _set____db54di;
  };
  protoOf(Embed).c5c = function () {
    return this.type;
  };
  protoOf(Embed).i5b = function (_set____db54di) {
    this.description = _set____db54di;
  };
  protoOf(Embed).j5b = function () {
    return this.description;
  };
  protoOf(Embed).b5b = function (_set____db54di) {
    this.url = _set____db54di;
  };
  protoOf(Embed).p3w = function () {
    return this.url;
  };
  protoOf(Embed).k5d = function (_set____db54di) {
    this.timestamp = _set____db54di;
  };
  protoOf(Embed).l5d = function () {
    return this.timestamp;
  };
  protoOf(Embed).m5d = function (_set____db54di) {
    this.color = _set____db54di;
  };
  protoOf(Embed).n5d = function () {
    return this.color;
  };
  protoOf(Embed).o5d = function (_set____db54di) {
    this.footer = _set____db54di;
  };
  protoOf(Embed).p5d = function () {
    return this.footer;
  };
  protoOf(Embed).q5d = function (_set____db54di) {
    this.image = _set____db54di;
  };
  protoOf(Embed).r5d = function () {
    return this.image;
  };
  protoOf(Embed).s5d = function (_set____db54di) {
    this.thumbnail = _set____db54di;
  };
  protoOf(Embed).t5d = function () {
    return this.thumbnail;
  };
  protoOf(Embed).u5d = function (_set____db54di) {
    this.video = _set____db54di;
  };
  protoOf(Embed).v5d = function () {
    return this.video;
  };
  protoOf(Embed).w5d = function (_set____db54di) {
    this.provider = _set____db54di;
  };
  protoOf(Embed).x5d = function () {
    return this.provider;
  };
  protoOf(Embed).y5d = function (_set____db54di) {
    this.author = _set____db54di;
  };
  protoOf(Embed).z5d = function () {
    return this.author;
  };
  protoOf(Embed).a5e = function (_set____db54di) {
    this.fields = _set____db54di;
  };
  protoOf(Embed).b5e = function () {
    return this.fields;
  };
  protoOf(Embed).c5e = function (_set____db54di) {
    this.contentScanVersion = _set____db54di;
  };
  protoOf(Embed).d5e = function () {
    return this.contentScanVersion;
  };
  var EmbedFooter$Companion$instance;
  var EmbedFooter$$serializer$instance;
  function EmbedFooter$$serializer$getInstance() {
    if (EmbedFooter$$serializer$instance == null)
      new EmbedFooter$$serializer();
    return EmbedFooter$$serializer$instance;
  }
  function EmbedFooter$Companion() {
  }
  function EmbedFooter$$serializer() {
    EmbedFooter$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.EmbedFooter', this, 3);
    tmp0_serialDesc.oy('text', true);
    tmp0_serialDesc.oy('iconUrl', true);
    tmp0_serialDesc.oy('proxyIconUrl', true);
    this.e5e_1 = tmp0_serialDesc;
  }
  protoOf(EmbedFooter$$serializer).f5e = function (encoder, value) {
    var tmp0_desc = this.e5e_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.text == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.text);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.iconUrl == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.iconUrl);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.proxyIconUrl == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.proxyIconUrl);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(EmbedFooter$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.f5e(encoder, tmp instanceof EmbedFooter ? tmp : THROW_CCE());
  };
  protoOf(EmbedFooter$$serializer).fo = function (decoder) {
    var tmp0_desc = this.e5e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return EmbedFooter$EmbedFooter_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(EmbedFooter$$serializer).do = function () {
    return this.e5e_1;
  };
  protoOf(EmbedFooter$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function EmbedFooter$EmbedFooter_init_$Init$(seen0, text, iconUrl, proxyIconUrl, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, EmbedFooter$$serializer$getInstance().e5e_1);
    }
    if (0 === (seen0 & 1))
      $this.text = null;
    else
      $this.text = text;
    if (0 === (seen0 & 2))
      $this.iconUrl = null;
    else
      $this.iconUrl = iconUrl;
    if (0 === (seen0 & 4))
      $this.proxyIconUrl = null;
    else
      $this.proxyIconUrl = proxyIconUrl;
    return $this;
  }
  function EmbedFooter$EmbedFooter_init_$Create$(seen0, text, iconUrl, proxyIconUrl, serializationConstructorMarker) {
    return EmbedFooter$EmbedFooter_init_$Init$(seen0, text, iconUrl, proxyIconUrl, serializationConstructorMarker, objectCreate(protoOf(EmbedFooter)));
  }
  function EmbedFooter() {
    this.text = null;
    this.iconUrl = null;
    this.proxyIconUrl = null;
  }
  protoOf(EmbedFooter).g5e = function (_set____db54di) {
    this.text = _set____db54di;
  };
  protoOf(EmbedFooter).h5e = function () {
    return this.text;
  };
  protoOf(EmbedFooter).i5e = function (_set____db54di) {
    this.iconUrl = _set____db54di;
  };
  protoOf(EmbedFooter).j5e = function () {
    return this.iconUrl;
  };
  protoOf(EmbedFooter).k5e = function (_set____db54di) {
    this.proxyIconUrl = _set____db54di;
  };
  protoOf(EmbedFooter).l5e = function () {
    return this.proxyIconUrl;
  };
  var EmbedMedia$Companion$instance;
  var EmbedMedia$$serializer$instance;
  function EmbedMedia$$serializer$getInstance() {
    if (EmbedMedia$$serializer$instance == null)
      new EmbedMedia$$serializer();
    return EmbedMedia$$serializer$instance;
  }
  function EmbedMedia$Companion() {
  }
  function EmbedMedia$$serializer() {
    EmbedMedia$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.EmbedMedia', this, 7);
    tmp0_serialDesc.oy('url', true);
    tmp0_serialDesc.oy('proxyUrl', true);
    tmp0_serialDesc.oy('height', true);
    tmp0_serialDesc.oy('width', true);
    tmp0_serialDesc.oy('contentType', true);
    tmp0_serialDesc.oy('placeholder', true);
    tmp0_serialDesc.oy('placeholderVersion', true);
    this.m5e_1 = tmp0_serialDesc;
  }
  protoOf(EmbedMedia$$serializer).n5e = function (encoder, value) {
    var tmp0_desc = this.m5e_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.url == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.url);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.proxyUrl == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.proxyUrl);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.height == null)) {
      tmp1_output.ys(tmp0_desc, 2, IntSerializer$getInstance(), value.height);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.width == null)) {
      tmp1_output.ys(tmp0_desc, 3, IntSerializer$getInstance(), value.width);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.contentType == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.contentType);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.placeholder == null)) {
      tmp1_output.ys(tmp0_desc, 5, StringSerializer$getInstance(), value.placeholder);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.placeholderVersion == null)) {
      tmp1_output.ys(tmp0_desc, 6, IntSerializer$getInstance(), value.placeholderVersion);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(EmbedMedia$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.n5e(encoder, tmp instanceof EmbedMedia ? tmp : THROW_CCE());
  };
  protoOf(EmbedMedia$$serializer).fo = function (decoder) {
    var tmp0_desc = this.m5e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_input = decoder.fr(tmp0_desc);
    if (tmp11_input.vr()) {
      tmp4_local0 = tmp11_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp11_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp11_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp11_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp11_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp11_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp11_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp11_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp11_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp11_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp11_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp11_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp11_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp11_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp11_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp11_input.gr(tmp0_desc);
    return EmbedMedia$EmbedMedia_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, null);
  };
  protoOf(EmbedMedia$$serializer).do = function () {
    return this.m5e_1;
  };
  protoOf(EmbedMedia$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance())];
  };
  function EmbedMedia$EmbedMedia_init_$Init$(seen0, url, proxyUrl, height, width, contentType, placeholder, placeholderVersion, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, EmbedMedia$$serializer$getInstance().m5e_1);
    }
    if (0 === (seen0 & 1))
      $this.url = null;
    else
      $this.url = url;
    if (0 === (seen0 & 2))
      $this.proxyUrl = null;
    else
      $this.proxyUrl = proxyUrl;
    if (0 === (seen0 & 4))
      $this.height = null;
    else
      $this.height = height;
    if (0 === (seen0 & 8))
      $this.width = null;
    else
      $this.width = width;
    if (0 === (seen0 & 16))
      $this.contentType = null;
    else
      $this.contentType = contentType;
    if (0 === (seen0 & 32))
      $this.placeholder = null;
    else
      $this.placeholder = placeholder;
    if (0 === (seen0 & 64))
      $this.placeholderVersion = null;
    else
      $this.placeholderVersion = placeholderVersion;
    return $this;
  }
  function EmbedMedia$EmbedMedia_init_$Create$(seen0, url, proxyUrl, height, width, contentType, placeholder, placeholderVersion, serializationConstructorMarker) {
    return EmbedMedia$EmbedMedia_init_$Init$(seen0, url, proxyUrl, height, width, contentType, placeholder, placeholderVersion, serializationConstructorMarker, objectCreate(protoOf(EmbedMedia)));
  }
  function EmbedMedia() {
    this.url = null;
    this.proxyUrl = null;
    this.height = null;
    this.width = null;
    this.contentType = null;
    this.placeholder = null;
    this.placeholderVersion = null;
  }
  protoOf(EmbedMedia).b5b = function (_set____db54di) {
    this.url = _set____db54di;
  };
  protoOf(EmbedMedia).p3w = function () {
    return this.url;
  };
  protoOf(EmbedMedia).m5b = function (_set____db54di) {
    this.proxyUrl = _set____db54di;
  };
  protoOf(EmbedMedia).n5b = function () {
    return this.proxyUrl;
  };
  protoOf(EmbedMedia).o5b = function (_set____db54di) {
    this.height = _set____db54di;
  };
  protoOf(EmbedMedia).p5b = function () {
    return this.height;
  };
  protoOf(EmbedMedia).q5b = function (_set____db54di) {
    this.width = _set____db54di;
  };
  protoOf(EmbedMedia).r5b = function () {
    return this.width;
  };
  protoOf(EmbedMedia).k5b = function (_set____db54di) {
    this.contentType = _set____db54di;
  };
  protoOf(EmbedMedia).x3a = function () {
    return this.contentType;
  };
  protoOf(EmbedMedia).o5e = function (_set____db54di) {
    this.placeholder = _set____db54di;
  };
  protoOf(EmbedMedia).p5e = function () {
    return this.placeholder;
  };
  protoOf(EmbedMedia).q5e = function (_set____db54di) {
    this.placeholderVersion = _set____db54di;
  };
  protoOf(EmbedMedia).r5e = function () {
    return this.placeholderVersion;
  };
  var EmbedProvider$Companion$instance;
  var EmbedProvider$$serializer$instance;
  function EmbedProvider$$serializer$getInstance() {
    if (EmbedProvider$$serializer$instance == null)
      new EmbedProvider$$serializer();
    return EmbedProvider$$serializer$instance;
  }
  function EmbedProvider$Companion() {
  }
  function EmbedProvider$$serializer() {
    EmbedProvider$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.EmbedProvider', this, 2);
    tmp0_serialDesc.oy('name', true);
    tmp0_serialDesc.oy('url', true);
    this.s5e_1 = tmp0_serialDesc;
  }
  protoOf(EmbedProvider$$serializer).t5e = function (encoder, value) {
    var tmp0_desc = this.s5e_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.name == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.name);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.url == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.url);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(EmbedProvider$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t5e(encoder, tmp instanceof EmbedProvider ? tmp : THROW_CCE());
  };
  protoOf(EmbedProvider$$serializer).fo = function (decoder) {
    var tmp0_desc = this.s5e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.fr(tmp0_desc);
    if (tmp6_input.vr()) {
      tmp4_local0 = tmp6_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.gr(tmp0_desc);
    return EmbedProvider$EmbedProvider_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf(EmbedProvider$$serializer).do = function () {
    return this.s5e_1;
  };
  protoOf(EmbedProvider$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function EmbedProvider$EmbedProvider_init_$Init$(seen0, name, url, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, EmbedProvider$$serializer$getInstance().s5e_1);
    }
    if (0 === (seen0 & 1))
      $this.name = null;
    else
      $this.name = name;
    if (0 === (seen0 & 2))
      $this.url = null;
    else
      $this.url = url;
    return $this;
  }
  function EmbedProvider$EmbedProvider_init_$Create$(seen0, name, url, serializationConstructorMarker) {
    return EmbedProvider$EmbedProvider_init_$Init$(seen0, name, url, serializationConstructorMarker, objectCreate(protoOf(EmbedProvider)));
  }
  function EmbedProvider() {
    this.name = null;
    this.url = null;
  }
  protoOf(EmbedProvider).h5c = function (_set____db54di) {
    this.name = _set____db54di;
  };
  protoOf(EmbedProvider).m = function () {
    return this.name;
  };
  protoOf(EmbedProvider).b5b = function (_set____db54di) {
    this.url = _set____db54di;
  };
  protoOf(EmbedProvider).p3w = function () {
    return this.url;
  };
  var EmbedAuthor$Companion$instance;
  var EmbedAuthor$$serializer$instance;
  function EmbedAuthor$$serializer$getInstance() {
    if (EmbedAuthor$$serializer$instance == null)
      new EmbedAuthor$$serializer();
    return EmbedAuthor$$serializer$instance;
  }
  function EmbedAuthor$Companion() {
  }
  function EmbedAuthor$$serializer() {
    EmbedAuthor$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.EmbedAuthor', this, 4);
    tmp0_serialDesc.oy('name', true);
    tmp0_serialDesc.oy('url', true);
    tmp0_serialDesc.oy('iconUrl', true);
    tmp0_serialDesc.oy('proxyIconUrl', true);
    this.u5e_1 = tmp0_serialDesc;
  }
  protoOf(EmbedAuthor$$serializer).v5e = function (encoder, value) {
    var tmp0_desc = this.u5e_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.name == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.name);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.url == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.url);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.iconUrl == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.iconUrl);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.proxyIconUrl == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.proxyIconUrl);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(EmbedAuthor$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.v5e(encoder, tmp instanceof EmbedAuthor ? tmp : THROW_CCE());
  };
  protoOf(EmbedAuthor$$serializer).fo = function (decoder) {
    var tmp0_desc = this.u5e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.fr(tmp0_desc);
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return EmbedAuthor$EmbedAuthor_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(EmbedAuthor$$serializer).do = function () {
    return this.u5e_1;
  };
  protoOf(EmbedAuthor$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function EmbedAuthor$EmbedAuthor_init_$Init$(seen0, name, url, iconUrl, proxyIconUrl, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, EmbedAuthor$$serializer$getInstance().u5e_1);
    }
    if (0 === (seen0 & 1))
      $this.name = null;
    else
      $this.name = name;
    if (0 === (seen0 & 2))
      $this.url = null;
    else
      $this.url = url;
    if (0 === (seen0 & 4))
      $this.iconUrl = null;
    else
      $this.iconUrl = iconUrl;
    if (0 === (seen0 & 8))
      $this.proxyIconUrl = null;
    else
      $this.proxyIconUrl = proxyIconUrl;
    return $this;
  }
  function EmbedAuthor$EmbedAuthor_init_$Create$(seen0, name, url, iconUrl, proxyIconUrl, serializationConstructorMarker) {
    return EmbedAuthor$EmbedAuthor_init_$Init$(seen0, name, url, iconUrl, proxyIconUrl, serializationConstructorMarker, objectCreate(protoOf(EmbedAuthor)));
  }
  function EmbedAuthor() {
    this.name = null;
    this.url = null;
    this.iconUrl = null;
    this.proxyIconUrl = null;
  }
  protoOf(EmbedAuthor).h5c = function (_set____db54di) {
    this.name = _set____db54di;
  };
  protoOf(EmbedAuthor).m = function () {
    return this.name;
  };
  protoOf(EmbedAuthor).b5b = function (_set____db54di) {
    this.url = _set____db54di;
  };
  protoOf(EmbedAuthor).p3w = function () {
    return this.url;
  };
  protoOf(EmbedAuthor).i5e = function (_set____db54di) {
    this.iconUrl = _set____db54di;
  };
  protoOf(EmbedAuthor).j5e = function () {
    return this.iconUrl;
  };
  protoOf(EmbedAuthor).k5e = function (_set____db54di) {
    this.proxyIconUrl = _set____db54di;
  };
  protoOf(EmbedAuthor).l5e = function () {
    return this.proxyIconUrl;
  };
  var EmbedField$Companion$instance;
  var EmbedField$$serializer$instance;
  function EmbedField$$serializer$getInstance() {
    if (EmbedField$$serializer$instance == null)
      new EmbedField$$serializer();
    return EmbedField$$serializer$instance;
  }
  function EmbedField$Companion() {
  }
  function EmbedField$$serializer() {
    EmbedField$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.EmbedField', this, 3);
    tmp0_serialDesc.oy('name', true);
    tmp0_serialDesc.oy('value', true);
    tmp0_serialDesc.oy('inline', true);
    this.w5e_1 = tmp0_serialDesc;
  }
  protoOf(EmbedField$$serializer).x5e = function (encoder, value) {
    var tmp0_desc = this.w5e_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.name == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.name);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.value == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.value);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.inline == null)) {
      tmp1_output.ys(tmp0_desc, 2, BooleanSerializer$getInstance(), value.inline);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(EmbedField$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.x5e(encoder, tmp instanceof EmbedField ? tmp : THROW_CCE());
  };
  protoOf(EmbedField$$serializer).fo = function (decoder) {
    var tmp0_desc = this.w5e_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return EmbedField$EmbedField_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(EmbedField$$serializer).do = function () {
    return this.w5e_1;
  };
  protoOf(EmbedField$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function EmbedField$EmbedField_init_$Init$(seen0, name, value, inline, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, EmbedField$$serializer$getInstance().w5e_1);
    }
    if (0 === (seen0 & 1))
      $this.name = null;
    else
      $this.name = name;
    if (0 === (seen0 & 2))
      $this.value = null;
    else
      $this.value = value;
    if (0 === (seen0 & 4))
      $this.inline = null;
    else
      $this.inline = inline;
    return $this;
  }
  function EmbedField$EmbedField_init_$Create$(seen0, name, value, inline, serializationConstructorMarker) {
    return EmbedField$EmbedField_init_$Init$(seen0, name, value, inline, serializationConstructorMarker, objectCreate(protoOf(EmbedField)));
  }
  function EmbedField() {
    this.name = null;
    this.value = null;
    this.inline = null;
  }
  protoOf(EmbedField).h5c = function (_set____db54di) {
    this.name = _set____db54di;
  };
  protoOf(EmbedField).m = function () {
    return this.name;
  };
  protoOf(EmbedField).y5e = function (_set____db54di) {
    this.value = _set____db54di;
  };
  protoOf(EmbedField).n1 = function () {
    return this.value;
  };
  protoOf(EmbedField).z5e = function (_set____db54di) {
    this.inline = _set____db54di;
  };
  protoOf(EmbedField).a5f = function () {
    return this.inline;
  };
  var Emoji$Companion$instance;
  var Emoji$$serializer$instance;
  function Emoji$$serializer$getInstance() {
    if (Emoji$$serializer$instance == null)
      new Emoji$$serializer();
    return Emoji$$serializer$instance;
  }
  function Emoji$Companion() {
  }
  function Emoji$$serializer() {
    Emoji$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.Emoji', this, 6);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('name', true);
    tmp0_serialDesc.oy('animated', true);
    tmp0_serialDesc.oy('requireColons', true);
    tmp0_serialDesc.oy('managed', true);
    tmp0_serialDesc.oy('available', true);
    this.b5f_1 = tmp0_serialDesc;
  }
  protoOf(Emoji$$serializer).c5f = function (encoder, value) {
    var tmp0_desc = this.b5f_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.name == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.name);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.animated == null)) {
      tmp1_output.ys(tmp0_desc, 2, BooleanSerializer$getInstance(), value.animated);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.requireColons == null)) {
      tmp1_output.ys(tmp0_desc, 3, BooleanSerializer$getInstance(), value.requireColons);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.managed == null)) {
      tmp1_output.ys(tmp0_desc, 4, BooleanSerializer$getInstance(), value.managed);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.available == null)) {
      tmp1_output.ys(tmp0_desc, 5, BooleanSerializer$getInstance(), value.available);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(Emoji$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.c5f(encoder, tmp instanceof Emoji ? tmp : THROW_CCE());
  };
  protoOf(Emoji$$serializer).fo = function (decoder) {
    var tmp0_desc = this.b5f_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_input = decoder.fr(tmp0_desc);
    if (tmp10_input.vr()) {
      tmp4_local0 = tmp10_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp10_input.gr(tmp0_desc);
    return Emoji$Emoji_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  };
  protoOf(Emoji$$serializer).do = function () {
    return this.b5f_1;
  };
  protoOf(Emoji$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function Emoji$Emoji_init_$Init$(seen0, id, name, animated, requireColons, managed, available, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Emoji$$serializer$getInstance().b5f_1);
    }
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.name = null;
    else
      $this.name = name;
    if (0 === (seen0 & 4))
      $this.animated = null;
    else
      $this.animated = animated;
    if (0 === (seen0 & 8))
      $this.requireColons = null;
    else
      $this.requireColons = requireColons;
    if (0 === (seen0 & 16))
      $this.managed = null;
    else
      $this.managed = managed;
    if (0 === (seen0 & 32))
      $this.available = null;
    else
      $this.available = available;
    return $this;
  }
  function Emoji$Emoji_init_$Create$(seen0, id, name, animated, requireColons, managed, available, serializationConstructorMarker) {
    return Emoji$Emoji_init_$Init$(seen0, id, name, animated, requireColons, managed, available, serializationConstructorMarker, objectCreate(protoOf(Emoji)));
  }
  function Emoji() {
    this.id = null;
    this.name = null;
    this.animated = null;
    this.requireColons = null;
    this.managed = null;
    this.available = null;
  }
  protoOf(Emoji).e5b = function (_set____db54di) {
    this.id = _set____db54di;
  };
  protoOf(Emoji).f5b = function () {
    return this.id;
  };
  protoOf(Emoji).h5c = function (_set____db54di) {
    this.name = _set____db54di;
  };
  protoOf(Emoji).m = function () {
    return this.name;
  };
  protoOf(Emoji).d5f = function (_set____db54di) {
    this.animated = _set____db54di;
  };
  protoOf(Emoji).e5f = function () {
    return this.animated;
  };
  protoOf(Emoji).f5f = function (_set____db54di) {
    this.requireColons = _set____db54di;
  };
  protoOf(Emoji).g5f = function () {
    return this.requireColons;
  };
  protoOf(Emoji).h5f = function (_set____db54di) {
    this.managed = _set____db54di;
  };
  protoOf(Emoji).i5f = function () {
    return this.managed;
  };
  protoOf(Emoji).j5f = function (_set____db54di) {
    this.available = _set____db54di;
  };
  protoOf(Emoji).k5f = function () {
    return this.available;
  };
  var Guild$Companion$instance;
  function Guild$Companion$getInstance() {
    Guild$static_init();
    return Guild$Companion$instance;
  }
  function Guild$Companion$Guild$Companion$$childSerializers$_anonymous__y4s074() {
    return new ReferenceArraySerializer(getKClass(Role), Role$$serializer$getInstance());
  }
  function Guild$Companion$Guild$Companion$$childSerializers$_anonymous__y4s074_0() {
    return new ReferenceArraySerializer(getKClass(Emoji), Emoji$$serializer$getInstance());
  }
  function Guild$Companion$Guild$Companion$$childSerializers$_anonymous__y4s074_1() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var Guild$$serializer$instance;
  function Guild$$serializer$getInstance() {
    if (Guild$$serializer$instance == null)
      new Guild$$serializer();
    return Guild$$serializer$instance;
  }
  var Guild$static_init_state;
  function Guild$static_init() {
    var state = Guild$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Guild);
    }
    Guild$static_init_state = 0;
    try {
      if (Guild$Companion$instance == null)
        new Guild$Companion();
    } catch ($p) {
      var reason = $p;
      Guild$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Guild$Companion() {
    Guild$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_0 = lazy(tmp, Guild$Companion$Guild$Companion$$childSerializers$_anonymous__y4s074);
    var tmp_1 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_2 = lazy(tmp_1, Guild$Companion$Guild$Companion$$childSerializers$_anonymous__y4s074_0);
    var tmp_3 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.l5f_1 = [null, null, null, null, null, null, null, null, null, null, null, tmp_0, tmp_2, lazy(tmp_3, Guild$Companion$Guild$Companion$$childSerializers$_anonymous__y4s074_1), null, null, null, null, null, null, null];
  }
  function Guild$$serializer() {
    Guild$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.Guild', this, 21);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('name', true);
    tmp0_serialDesc.oy('icon', true);
    tmp0_serialDesc.oy('splash', true);
    tmp0_serialDesc.oy('discoverySplash', true);
    tmp0_serialDesc.oy('owner', true);
    tmp0_serialDesc.oy('ownerId', true);
    tmp0_serialDesc.oy('permissions', true);
    tmp0_serialDesc.oy('afkChannelId', true);
    tmp0_serialDesc.oy('afkTimeout', true);
    tmp0_serialDesc.oy('verificationLevel', true);
    tmp0_serialDesc.oy('roles', true);
    tmp0_serialDesc.oy('emojis', true);
    tmp0_serialDesc.oy('features', true);
    tmp0_serialDesc.oy('description', true);
    tmp0_serialDesc.oy('banner', true);
    tmp0_serialDesc.oy('premiumTier', true);
    tmp0_serialDesc.oy('premiumSubscriptionCount', true);
    tmp0_serialDesc.oy('preferredLocale', true);
    tmp0_serialDesc.oy('approximateMemberCount', true);
    tmp0_serialDesc.oy('approximatePresenceCount', true);
    this.m5f_1 = tmp0_serialDesc;
  }
  protoOf(Guild$$serializer).n5f = function (encoder, value) {
    var tmp0_desc = this.m5f_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = Guild$Companion$getInstance().l5f_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.name == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.name);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.icon == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.icon);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.splash == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.splash);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.discoverySplash == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.discoverySplash);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.owner == null)) {
      tmp1_output.ys(tmp0_desc, 5, BooleanSerializer$getInstance(), value.owner);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.ownerId == null)) {
      tmp1_output.ys(tmp0_desc, 6, StringSerializer$getInstance(), value.ownerId);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.permissions == null)) {
      tmp1_output.ys(tmp0_desc, 7, StringSerializer$getInstance(), value.permissions);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.afkChannelId == null)) {
      tmp1_output.ys(tmp0_desc, 8, StringSerializer$getInstance(), value.afkChannelId);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !(value.afkTimeout == null)) {
      tmp1_output.ys(tmp0_desc, 9, IntSerializer$getInstance(), value.afkTimeout);
    }
    if (tmp1_output.ct(tmp0_desc, 10) ? true : !(value.verificationLevel == null)) {
      tmp1_output.ys(tmp0_desc, 10, IntSerializer$getInstance(), value.verificationLevel);
    }
    if (tmp1_output.ct(tmp0_desc, 11) ? true : !contentDeepEquals(value.roles, null)) {
      tmp1_output.ys(tmp0_desc, 11, tmp2_cached[11].n1(), value.roles);
    }
    if (tmp1_output.ct(tmp0_desc, 12) ? true : !contentDeepEquals(value.emojis, null)) {
      tmp1_output.ys(tmp0_desc, 12, tmp2_cached[12].n1(), value.emojis);
    }
    if (tmp1_output.ct(tmp0_desc, 13) ? true : !contentDeepEquals(value.features, null)) {
      tmp1_output.ys(tmp0_desc, 13, tmp2_cached[13].n1(), value.features);
    }
    if (tmp1_output.ct(tmp0_desc, 14) ? true : !(value.description == null)) {
      tmp1_output.ys(tmp0_desc, 14, StringSerializer$getInstance(), value.description);
    }
    if (tmp1_output.ct(tmp0_desc, 15) ? true : !(value.banner == null)) {
      tmp1_output.ys(tmp0_desc, 15, StringSerializer$getInstance(), value.banner);
    }
    if (tmp1_output.ct(tmp0_desc, 16) ? true : !(value.premiumTier == null)) {
      tmp1_output.ys(tmp0_desc, 16, IntSerializer$getInstance(), value.premiumTier);
    }
    if (tmp1_output.ct(tmp0_desc, 17) ? true : !(value.premiumSubscriptionCount == null)) {
      tmp1_output.ys(tmp0_desc, 17, IntSerializer$getInstance(), value.premiumSubscriptionCount);
    }
    if (tmp1_output.ct(tmp0_desc, 18) ? true : !(value.preferredLocale == null)) {
      tmp1_output.ys(tmp0_desc, 18, StringSerializer$getInstance(), value.preferredLocale);
    }
    if (tmp1_output.ct(tmp0_desc, 19) ? true : !(value.approximateMemberCount == null)) {
      tmp1_output.ys(tmp0_desc, 19, IntSerializer$getInstance(), value.approximateMemberCount);
    }
    if (tmp1_output.ct(tmp0_desc, 20) ? true : !(value.approximatePresenceCount == null)) {
      tmp1_output.ys(tmp0_desc, 20, IntSerializer$getInstance(), value.approximatePresenceCount);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(Guild$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.n5f(encoder, tmp instanceof Guild ? tmp : THROW_CCE());
  };
  protoOf(Guild$$serializer).fo = function (decoder) {
    var tmp0_desc = this.m5f_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_local10 = null;
    var tmp15_local11 = null;
    var tmp16_local12 = null;
    var tmp17_local13 = null;
    var tmp18_local14 = null;
    var tmp19_local15 = null;
    var tmp20_local16 = null;
    var tmp21_local17 = null;
    var tmp22_local18 = null;
    var tmp23_local19 = null;
    var tmp24_local20 = null;
    var tmp25_input = decoder.fr(tmp0_desc);
    var tmp26_cached = Guild$Companion$getInstance().l5f_1;
    if (tmp25_input.vr()) {
      tmp4_local0 = tmp25_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp25_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp25_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp25_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp25_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp25_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp25_input.tr(tmp0_desc, 6, StringSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp25_input.tr(tmp0_desc, 7, StringSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp25_input.tr(tmp0_desc, 8, StringSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp25_input.tr(tmp0_desc, 9, IntSerializer$getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
      tmp14_local10 = tmp25_input.tr(tmp0_desc, 10, IntSerializer$getInstance(), tmp14_local10);
      tmp3_bitMask0 = tmp3_bitMask0 | 1024;
      tmp15_local11 = tmp25_input.tr(tmp0_desc, 11, tmp26_cached[11].n1(), tmp15_local11);
      tmp3_bitMask0 = tmp3_bitMask0 | 2048;
      tmp16_local12 = tmp25_input.tr(tmp0_desc, 12, tmp26_cached[12].n1(), tmp16_local12);
      tmp3_bitMask0 = tmp3_bitMask0 | 4096;
      tmp17_local13 = tmp25_input.tr(tmp0_desc, 13, tmp26_cached[13].n1(), tmp17_local13);
      tmp3_bitMask0 = tmp3_bitMask0 | 8192;
      tmp18_local14 = tmp25_input.tr(tmp0_desc, 14, StringSerializer$getInstance(), tmp18_local14);
      tmp3_bitMask0 = tmp3_bitMask0 | 16384;
      tmp19_local15 = tmp25_input.tr(tmp0_desc, 15, StringSerializer$getInstance(), tmp19_local15);
      tmp3_bitMask0 = tmp3_bitMask0 | 32768;
      tmp20_local16 = tmp25_input.tr(tmp0_desc, 16, IntSerializer$getInstance(), tmp20_local16);
      tmp3_bitMask0 = tmp3_bitMask0 | 65536;
      tmp21_local17 = tmp25_input.tr(tmp0_desc, 17, IntSerializer$getInstance(), tmp21_local17);
      tmp3_bitMask0 = tmp3_bitMask0 | 131072;
      tmp22_local18 = tmp25_input.tr(tmp0_desc, 18, StringSerializer$getInstance(), tmp22_local18);
      tmp3_bitMask0 = tmp3_bitMask0 | 262144;
      tmp23_local19 = tmp25_input.tr(tmp0_desc, 19, IntSerializer$getInstance(), tmp23_local19);
      tmp3_bitMask0 = tmp3_bitMask0 | 524288;
      tmp24_local20 = tmp25_input.tr(tmp0_desc, 20, IntSerializer$getInstance(), tmp24_local20);
      tmp3_bitMask0 = tmp3_bitMask0 | 1048576;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp25_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp25_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp25_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp25_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp25_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp25_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp25_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp25_input.tr(tmp0_desc, 6, StringSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp25_input.tr(tmp0_desc, 7, StringSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp25_input.tr(tmp0_desc, 8, StringSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp25_input.tr(tmp0_desc, 9, IntSerializer$getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          case 10:
            tmp14_local10 = tmp25_input.tr(tmp0_desc, 10, IntSerializer$getInstance(), tmp14_local10);
            tmp3_bitMask0 = tmp3_bitMask0 | 1024;
            break;
          case 11:
            tmp15_local11 = tmp25_input.tr(tmp0_desc, 11, tmp26_cached[11].n1(), tmp15_local11);
            tmp3_bitMask0 = tmp3_bitMask0 | 2048;
            break;
          case 12:
            tmp16_local12 = tmp25_input.tr(tmp0_desc, 12, tmp26_cached[12].n1(), tmp16_local12);
            tmp3_bitMask0 = tmp3_bitMask0 | 4096;
            break;
          case 13:
            tmp17_local13 = tmp25_input.tr(tmp0_desc, 13, tmp26_cached[13].n1(), tmp17_local13);
            tmp3_bitMask0 = tmp3_bitMask0 | 8192;
            break;
          case 14:
            tmp18_local14 = tmp25_input.tr(tmp0_desc, 14, StringSerializer$getInstance(), tmp18_local14);
            tmp3_bitMask0 = tmp3_bitMask0 | 16384;
            break;
          case 15:
            tmp19_local15 = tmp25_input.tr(tmp0_desc, 15, StringSerializer$getInstance(), tmp19_local15);
            tmp3_bitMask0 = tmp3_bitMask0 | 32768;
            break;
          case 16:
            tmp20_local16 = tmp25_input.tr(tmp0_desc, 16, IntSerializer$getInstance(), tmp20_local16);
            tmp3_bitMask0 = tmp3_bitMask0 | 65536;
            break;
          case 17:
            tmp21_local17 = tmp25_input.tr(tmp0_desc, 17, IntSerializer$getInstance(), tmp21_local17);
            tmp3_bitMask0 = tmp3_bitMask0 | 131072;
            break;
          case 18:
            tmp22_local18 = tmp25_input.tr(tmp0_desc, 18, StringSerializer$getInstance(), tmp22_local18);
            tmp3_bitMask0 = tmp3_bitMask0 | 262144;
            break;
          case 19:
            tmp23_local19 = tmp25_input.tr(tmp0_desc, 19, IntSerializer$getInstance(), tmp23_local19);
            tmp3_bitMask0 = tmp3_bitMask0 | 524288;
            break;
          case 20:
            tmp24_local20 = tmp25_input.tr(tmp0_desc, 20, IntSerializer$getInstance(), tmp24_local20);
            tmp3_bitMask0 = tmp3_bitMask0 | 1048576;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp25_input.gr(tmp0_desc);
    return Guild$Guild_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, tmp14_local10, tmp15_local11, tmp16_local12, tmp17_local13, tmp18_local14, tmp19_local15, tmp20_local16, tmp21_local17, tmp22_local18, tmp23_local19, tmp24_local20, null);
  };
  protoOf(Guild$$serializer).do = function () {
    return this.m5f_1;
  };
  protoOf(Guild$$serializer).dz = function () {
    var tmp0_cached = Guild$Companion$getInstance().l5f_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(tmp0_cached[11].n1()), get_nullable(tmp0_cached[12].n1()), get_nullable(tmp0_cached[13].n1()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance())];
  };
  function Guild$Guild_init_$Init$(seen0, id, name, icon, splash, discoverySplash, owner, ownerId, permissions, afkChannelId, afkTimeout, verificationLevel, roles, emojis, features, description, banner, premiumTier, premiumSubscriptionCount, preferredLocale, approximateMemberCount, approximatePresenceCount, serializationConstructorMarker, $this) {
    Guild$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Guild$$serializer$getInstance().m5f_1);
    }
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.name = null;
    else
      $this.name = name;
    if (0 === (seen0 & 4))
      $this.icon = null;
    else
      $this.icon = icon;
    if (0 === (seen0 & 8))
      $this.splash = null;
    else
      $this.splash = splash;
    if (0 === (seen0 & 16))
      $this.discoverySplash = null;
    else
      $this.discoverySplash = discoverySplash;
    if (0 === (seen0 & 32))
      $this.owner = null;
    else
      $this.owner = owner;
    if (0 === (seen0 & 64))
      $this.ownerId = null;
    else
      $this.ownerId = ownerId;
    if (0 === (seen0 & 128))
      $this.permissions = null;
    else
      $this.permissions = permissions;
    if (0 === (seen0 & 256))
      $this.afkChannelId = null;
    else
      $this.afkChannelId = afkChannelId;
    if (0 === (seen0 & 512))
      $this.afkTimeout = null;
    else
      $this.afkTimeout = afkTimeout;
    if (0 === (seen0 & 1024))
      $this.verificationLevel = null;
    else
      $this.verificationLevel = verificationLevel;
    if (0 === (seen0 & 2048))
      $this.roles = null;
    else
      $this.roles = roles;
    if (0 === (seen0 & 4096))
      $this.emojis = null;
    else
      $this.emojis = emojis;
    if (0 === (seen0 & 8192))
      $this.features = null;
    else
      $this.features = features;
    if (0 === (seen0 & 16384))
      $this.description = null;
    else
      $this.description = description;
    if (0 === (seen0 & 32768))
      $this.banner = null;
    else
      $this.banner = banner;
    if (0 === (seen0 & 65536))
      $this.premiumTier = null;
    else
      $this.premiumTier = premiumTier;
    if (0 === (seen0 & 131072))
      $this.premiumSubscriptionCount = null;
    else
      $this.premiumSubscriptionCount = premiumSubscriptionCount;
    if (0 === (seen0 & 262144))
      $this.preferredLocale = null;
    else
      $this.preferredLocale = preferredLocale;
    if (0 === (seen0 & 524288))
      $this.approximateMemberCount = null;
    else
      $this.approximateMemberCount = approximateMemberCount;
    if (0 === (seen0 & 1048576))
      $this.approximatePresenceCount = null;
    else
      $this.approximatePresenceCount = approximatePresenceCount;
    return $this;
  }
  function Guild$Guild_init_$Create$(seen0, id, name, icon, splash, discoverySplash, owner, ownerId, permissions, afkChannelId, afkTimeout, verificationLevel, roles, emojis, features, description, banner, premiumTier, premiumSubscriptionCount, preferredLocale, approximateMemberCount, approximatePresenceCount, serializationConstructorMarker) {
    return Guild$Guild_init_$Init$(seen0, id, name, icon, splash, discoverySplash, owner, ownerId, permissions, afkChannelId, afkTimeout, verificationLevel, roles, emojis, features, description, banner, premiumTier, premiumSubscriptionCount, preferredLocale, approximateMemberCount, approximatePresenceCount, serializationConstructorMarker, objectCreate(protoOf(Guild)));
  }
  function Guild() {
    Guild$Companion$getInstance();
    Guild$static_init();
    this.id = null;
    this.name = null;
    this.icon = null;
    this.splash = null;
    this.discoverySplash = null;
    this.owner = null;
    this.ownerId = null;
    this.permissions = null;
    this.afkChannelId = null;
    this.afkTimeout = null;
    this.verificationLevel = null;
    this.roles = null;
    this.emojis = null;
    this.features = null;
    this.description = null;
    this.banner = null;
    this.premiumTier = null;
    this.premiumSubscriptionCount = null;
    this.preferredLocale = null;
    this.approximateMemberCount = null;
    this.approximatePresenceCount = null;
  }
  protoOf(Guild).e5b = function (_set____db54di) {
    this.id = _set____db54di;
  };
  protoOf(Guild).f5b = function () {
    return this.id;
  };
  protoOf(Guild).h5c = function (_set____db54di) {
    this.name = _set____db54di;
  };
  protoOf(Guild).m = function () {
    return this.name;
  };
  protoOf(Guild).w5c = function (_set____db54di) {
    this.icon = _set____db54di;
  };
  protoOf(Guild).x5c = function () {
    return this.icon;
  };
  protoOf(Guild).o5f = function (_set____db54di) {
    this.splash = _set____db54di;
  };
  protoOf(Guild).p5f = function () {
    return this.splash;
  };
  protoOf(Guild).q5f = function (_set____db54di) {
    this.discoverySplash = _set____db54di;
  };
  protoOf(Guild).r5f = function () {
    return this.discoverySplash;
  };
  protoOf(Guild).s5f = function (_set____db54di) {
    this.owner = _set____db54di;
  };
  protoOf(Guild).t5f = function () {
    return this.owner;
  };
  protoOf(Guild).y5c = function (_set____db54di) {
    this.ownerId = _set____db54di;
  };
  protoOf(Guild).z5c = function () {
    return this.ownerId;
  };
  protoOf(Guild).u5f = function (_set____db54di) {
    this.permissions = _set____db54di;
  };
  protoOf(Guild).v5f = function () {
    return this.permissions;
  };
  protoOf(Guild).w5f = function (_set____db54di) {
    this.afkChannelId = _set____db54di;
  };
  protoOf(Guild).x5f = function () {
    return this.afkChannelId;
  };
  protoOf(Guild).y5f = function (_set____db54di) {
    this.afkTimeout = _set____db54di;
  };
  protoOf(Guild).z5f = function () {
    return this.afkTimeout;
  };
  protoOf(Guild).a5g = function (_set____db54di) {
    this.verificationLevel = _set____db54di;
  };
  protoOf(Guild).b5g = function () {
    return this.verificationLevel;
  };
  protoOf(Guild).c5g = function (_set____db54di) {
    this.roles = _set____db54di;
  };
  protoOf(Guild).d5g = function () {
    return this.roles;
  };
  protoOf(Guild).e5g = function (_set____db54di) {
    this.emojis = _set____db54di;
  };
  protoOf(Guild).f5g = function () {
    return this.emojis;
  };
  protoOf(Guild).g5g = function (_set____db54di) {
    this.features = _set____db54di;
  };
  protoOf(Guild).h5g = function () {
    return this.features;
  };
  protoOf(Guild).i5b = function (_set____db54di) {
    this.description = _set____db54di;
  };
  protoOf(Guild).j5b = function () {
    return this.description;
  };
  protoOf(Guild).i5g = function (_set____db54di) {
    this.banner = _set____db54di;
  };
  protoOf(Guild).j5g = function () {
    return this.banner;
  };
  protoOf(Guild).k5g = function (_set____db54di) {
    this.premiumTier = _set____db54di;
  };
  protoOf(Guild).l5g = function () {
    return this.premiumTier;
  };
  protoOf(Guild).m5g = function (_set____db54di) {
    this.premiumSubscriptionCount = _set____db54di;
  };
  protoOf(Guild).n5g = function () {
    return this.premiumSubscriptionCount;
  };
  protoOf(Guild).o5g = function (_set____db54di) {
    this.preferredLocale = _set____db54di;
  };
  protoOf(Guild).p5g = function () {
    return this.preferredLocale;
  };
  protoOf(Guild).q5g = function (_set____db54di) {
    this.approximateMemberCount = _set____db54di;
  };
  protoOf(Guild).r5g = function () {
    return this.approximateMemberCount;
  };
  protoOf(Guild).s5g = function (_set____db54di) {
    this.approximatePresenceCount = _set____db54di;
  };
  protoOf(Guild).t5g = function () {
    return this.approximatePresenceCount;
  };
  var GuildMember$Companion$instance;
  function GuildMember$Companion$getInstance() {
    GuildMember$static_init();
    return GuildMember$Companion$instance;
  }
  function GuildMember$Companion$GuildMember$Companion$$childSerializers$_anonymous__uikwms() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var GuildMember$$serializer$instance;
  function GuildMember$$serializer$getInstance() {
    if (GuildMember$$serializer$instance == null)
      new GuildMember$$serializer();
    return GuildMember$$serializer$instance;
  }
  var GuildMember$static_init_state;
  function GuildMember$static_init() {
    var state = GuildMember$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(GuildMember);
    }
    GuildMember$static_init_state = 0;
    try {
      if (GuildMember$Companion$instance == null)
        new GuildMember$Companion();
    } catch ($p) {
      var reason = $p;
      GuildMember$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function GuildMember$Companion() {
    GuildMember$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.u5g_1 = [null, null, null, lazy(tmp, GuildMember$Companion$GuildMember$Companion$$childSerializers$_anonymous__uikwms), null, null, null, null, null, null, null];
  }
  function GuildMember$$serializer() {
    GuildMember$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.GuildMember', this, 11);
    tmp0_serialDesc.oy('user', true);
    tmp0_serialDesc.oy('nick', true);
    tmp0_serialDesc.oy('avatar', true);
    tmp0_serialDesc.oy('roles', true);
    tmp0_serialDesc.oy('joinedAt', true);
    tmp0_serialDesc.oy('premiumSince', true);
    tmp0_serialDesc.oy('deaf', true);
    tmp0_serialDesc.oy('mute', true);
    tmp0_serialDesc.oy('flags', true);
    tmp0_serialDesc.oy('pending', true);
    tmp0_serialDesc.oy('communicationDisabledUntil', true);
    this.v5g_1 = tmp0_serialDesc;
  }
  protoOf(GuildMember$$serializer).w5g = function (encoder, value) {
    var tmp0_desc = this.v5g_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = GuildMember$Companion$getInstance().u5g_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.user == null)) {
      tmp1_output.ys(tmp0_desc, 0, User$$serializer$getInstance(), value.user);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.nick == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.nick);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.avatar == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.avatar);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !contentDeepEquals(value.roles, null)) {
      tmp1_output.ys(tmp0_desc, 3, tmp2_cached[3].n1(), value.roles);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.joinedAt == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.joinedAt);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.premiumSince == null)) {
      tmp1_output.ys(tmp0_desc, 5, StringSerializer$getInstance(), value.premiumSince);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.deaf == null)) {
      tmp1_output.ys(tmp0_desc, 6, BooleanSerializer$getInstance(), value.deaf);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.mute == null)) {
      tmp1_output.ys(tmp0_desc, 7, BooleanSerializer$getInstance(), value.mute);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.flags == null)) {
      tmp1_output.ys(tmp0_desc, 8, IntSerializer$getInstance(), value.flags);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !(value.pending == null)) {
      tmp1_output.ys(tmp0_desc, 9, BooleanSerializer$getInstance(), value.pending);
    }
    if (tmp1_output.ct(tmp0_desc, 10) ? true : !(value.communicationDisabledUntil == null)) {
      tmp1_output.ys(tmp0_desc, 10, StringSerializer$getInstance(), value.communicationDisabledUntil);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(GuildMember$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.w5g(encoder, tmp instanceof GuildMember ? tmp : THROW_CCE());
  };
  protoOf(GuildMember$$serializer).fo = function (decoder) {
    var tmp0_desc = this.v5g_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_local10 = null;
    var tmp15_input = decoder.fr(tmp0_desc);
    var tmp16_cached = GuildMember$Companion$getInstance().u5g_1;
    if (tmp15_input.vr()) {
      tmp4_local0 = tmp15_input.tr(tmp0_desc, 0, User$$serializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp15_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp15_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp15_input.tr(tmp0_desc, 3, tmp16_cached[3].n1(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp15_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp15_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp15_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp15_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp15_input.tr(tmp0_desc, 8, IntSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp15_input.tr(tmp0_desc, 9, BooleanSerializer$getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
      tmp14_local10 = tmp15_input.tr(tmp0_desc, 10, StringSerializer$getInstance(), tmp14_local10);
      tmp3_bitMask0 = tmp3_bitMask0 | 1024;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp15_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp15_input.tr(tmp0_desc, 0, User$$serializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp15_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp15_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp15_input.tr(tmp0_desc, 3, tmp16_cached[3].n1(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp15_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp15_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp15_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp15_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp15_input.tr(tmp0_desc, 8, IntSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp15_input.tr(tmp0_desc, 9, BooleanSerializer$getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          case 10:
            tmp14_local10 = tmp15_input.tr(tmp0_desc, 10, StringSerializer$getInstance(), tmp14_local10);
            tmp3_bitMask0 = tmp3_bitMask0 | 1024;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp15_input.gr(tmp0_desc);
    return GuildMember$GuildMember_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, tmp14_local10, null);
  };
  protoOf(GuildMember$$serializer).do = function () {
    return this.v5g_1;
  };
  protoOf(GuildMember$$serializer).dz = function () {
    var tmp0_cached = GuildMember$Companion$getInstance().u5g_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(User$$serializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[3].n1()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function GuildMember$GuildMember_init_$Init$(seen0, user, nick, avatar, roles, joinedAt, premiumSince, deaf, mute, flags, pending, communicationDisabledUntil, serializationConstructorMarker, $this) {
    GuildMember$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, GuildMember$$serializer$getInstance().v5g_1);
    }
    if (0 === (seen0 & 1))
      $this.user = null;
    else
      $this.user = user;
    if (0 === (seen0 & 2))
      $this.nick = null;
    else
      $this.nick = nick;
    if (0 === (seen0 & 4))
      $this.avatar = null;
    else
      $this.avatar = avatar;
    if (0 === (seen0 & 8))
      $this.roles = null;
    else
      $this.roles = roles;
    if (0 === (seen0 & 16))
      $this.joinedAt = null;
    else
      $this.joinedAt = joinedAt;
    if (0 === (seen0 & 32))
      $this.premiumSince = null;
    else
      $this.premiumSince = premiumSince;
    if (0 === (seen0 & 64))
      $this.deaf = null;
    else
      $this.deaf = deaf;
    if (0 === (seen0 & 128))
      $this.mute = null;
    else
      $this.mute = mute;
    if (0 === (seen0 & 256))
      $this.flags = null;
    else
      $this.flags = flags;
    if (0 === (seen0 & 512))
      $this.pending = null;
    else
      $this.pending = pending;
    if (0 === (seen0 & 1024))
      $this.communicationDisabledUntil = null;
    else
      $this.communicationDisabledUntil = communicationDisabledUntil;
    return $this;
  }
  function GuildMember$GuildMember_init_$Create$(seen0, user, nick, avatar, roles, joinedAt, premiumSince, deaf, mute, flags, pending, communicationDisabledUntil, serializationConstructorMarker) {
    return GuildMember$GuildMember_init_$Init$(seen0, user, nick, avatar, roles, joinedAt, premiumSince, deaf, mute, flags, pending, communicationDisabledUntil, serializationConstructorMarker, objectCreate(protoOf(GuildMember)));
  }
  function GuildMember() {
    GuildMember$Companion$getInstance();
    GuildMember$static_init();
    this.user = null;
    this.nick = null;
    this.avatar = null;
    this.roles = null;
    this.joinedAt = null;
    this.premiumSince = null;
    this.deaf = null;
    this.mute = null;
    this.flags = null;
    this.pending = null;
    this.communicationDisabledUntil = null;
  }
  protoOf(GuildMember).x5g = function (_set____db54di) {
    this.user = _set____db54di;
  };
  protoOf(GuildMember).h3a = function () {
    return this.user;
  };
  protoOf(GuildMember).y5g = function (_set____db54di) {
    this.nick = _set____db54di;
  };
  protoOf(GuildMember).z5g = function () {
    return this.nick;
  };
  protoOf(GuildMember).a5h = function (_set____db54di) {
    this.avatar = _set____db54di;
  };
  protoOf(GuildMember).b5h = function () {
    return this.avatar;
  };
  protoOf(GuildMember).c5h = function (_set____db54di) {
    this.roles = _set____db54di;
  };
  protoOf(GuildMember).d5g = function () {
    return this.roles;
  };
  protoOf(GuildMember).d5h = function (_set____db54di) {
    this.joinedAt = _set____db54di;
  };
  protoOf(GuildMember).e5h = function () {
    return this.joinedAt;
  };
  protoOf(GuildMember).f5h = function (_set____db54di) {
    this.premiumSince = _set____db54di;
  };
  protoOf(GuildMember).g5h = function () {
    return this.premiumSince;
  };
  protoOf(GuildMember).h5h = function (_set____db54di) {
    this.deaf = _set____db54di;
  };
  protoOf(GuildMember).i5h = function () {
    return this.deaf;
  };
  protoOf(GuildMember).j5h = function (_set____db54di) {
    this.mute = _set____db54di;
  };
  protoOf(GuildMember).k5h = function () {
    return this.mute;
  };
  protoOf(GuildMember).l5h = function (_set____db54di) {
    this.flags = _set____db54di;
  };
  protoOf(GuildMember).m5h = function () {
    return this.flags;
  };
  protoOf(GuildMember).n5h = function (_set____db54di) {
    this.pending = _set____db54di;
  };
  protoOf(GuildMember).o5h = function () {
    return this.pending;
  };
  protoOf(GuildMember).p5h = function (_set____db54di) {
    this.communicationDisabledUntil = _set____db54di;
  };
  protoOf(GuildMember).q5h = function () {
    return this.communicationDisabledUntil;
  };
  var Message$Companion$instance;
  function Message$Companion$getInstance() {
    Message$static_init();
    return Message$Companion$instance;
  }
  function Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8() {
    return new ReferenceArraySerializer(getKClass(User), User$$serializer$getInstance());
  }
  function Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_0() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  function Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_1() {
    return new ReferenceArraySerializer(getKClass(Attachment), Attachment$$serializer$getInstance());
  }
  function Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_2() {
    return new ReferenceArraySerializer(getKClass(Embed), Embed$$serializer$getInstance());
  }
  function Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_3() {
    return new ReferenceArraySerializer(getKClass(Reaction), Reaction$$serializer$getInstance());
  }
  function Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_4() {
    return new ReferenceArraySerializer(getKClass(MessageComponent), MessageComponentSerializer$getInstance());
  }
  var Message$$serializer$instance;
  function Message$$serializer$getInstance() {
    if (Message$$serializer$instance == null)
      new Message$$serializer();
    return Message$$serializer$instance;
  }
  var Message$static_init_state;
  function Message$static_init() {
    var state = Message$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Message);
    }
    Message$static_init_state = 0;
    try {
      if (Message$Companion$instance == null)
        new Message$Companion();
    } catch ($p) {
      var reason = $p;
      Message$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Message$Companion() {
    Message$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_0 = lazy(tmp, Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8);
    var tmp_1 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_2 = lazy(tmp_1, Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_0);
    var tmp_3 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_4 = lazy(tmp_3, Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_1);
    var tmp_5 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_6 = lazy(tmp_5, Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_2);
    var tmp_7 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_8 = lazy(tmp_7, Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_3);
    var tmp_9 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.r5h_1 = [null, null, null, null, null, null, null, null, tmp_0, tmp_2, tmp_4, tmp_6, tmp_8, null, null, null, null, lazy(tmp_9, Message$Companion$Message$Companion$$childSerializers$_anonymous__i3q1k8_4), null, null, null, null, null];
  }
  function Message$$serializer() {
    Message$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.Message', this, 23);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('channelId', true);
    tmp0_serialDesc.oy('author', true);
    tmp0_serialDesc.oy('content', true);
    tmp0_serialDesc.oy('timestamp', true);
    tmp0_serialDesc.oy('editedTimestamp', true);
    tmp0_serialDesc.oy('tts', true);
    tmp0_serialDesc.oy('mentionEveryone', true);
    tmp0_serialDesc.oy('mentions', true);
    tmp0_serialDesc.oy('mentionRoles', true);
    tmp0_serialDesc.oy('attachments', true);
    tmp0_serialDesc.oy('embeds', true);
    tmp0_serialDesc.oy('reactions', true);
    tmp0_serialDesc.oy('pinned', true);
    tmp0_serialDesc.oy('webhookId', true);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('flags', true);
    tmp0_serialDesc.oy('components', true);
    tmp0_serialDesc.oy('guildId', true);
    tmp0_serialDesc.oy('member', true);
    tmp0_serialDesc.oy('messageReference', true);
    tmp0_serialDesc.oy('referencedMessage', true);
    tmp0_serialDesc.oy('position', true);
    this.s5h_1 = tmp0_serialDesc;
  }
  protoOf(Message$$serializer).t5h = function (encoder, value) {
    var tmp0_desc = this.s5h_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = Message$Companion$getInstance().r5h_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.channelId == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.channelId);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.author == null)) {
      tmp1_output.ys(tmp0_desc, 2, User$$serializer$getInstance(), value.author);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.content == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.content);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.timestamp == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.timestamp);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.editedTimestamp == null)) {
      tmp1_output.ys(tmp0_desc, 5, StringSerializer$getInstance(), value.editedTimestamp);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.tts == null)) {
      tmp1_output.ys(tmp0_desc, 6, BooleanSerializer$getInstance(), value.tts);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.mentionEveryone == null)) {
      tmp1_output.ys(tmp0_desc, 7, BooleanSerializer$getInstance(), value.mentionEveryone);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !contentDeepEquals(value.mentions, null)) {
      tmp1_output.ys(tmp0_desc, 8, tmp2_cached[8].n1(), value.mentions);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !contentDeepEquals(value.mentionRoles, null)) {
      tmp1_output.ys(tmp0_desc, 9, tmp2_cached[9].n1(), value.mentionRoles);
    }
    if (tmp1_output.ct(tmp0_desc, 10) ? true : !contentDeepEquals(value.attachments, null)) {
      tmp1_output.ys(tmp0_desc, 10, tmp2_cached[10].n1(), value.attachments);
    }
    if (tmp1_output.ct(tmp0_desc, 11) ? true : !contentDeepEquals(value.embeds, null)) {
      tmp1_output.ys(tmp0_desc, 11, tmp2_cached[11].n1(), value.embeds);
    }
    if (tmp1_output.ct(tmp0_desc, 12) ? true : !contentDeepEquals(value.reactions, null)) {
      tmp1_output.ys(tmp0_desc, 12, tmp2_cached[12].n1(), value.reactions);
    }
    if (tmp1_output.ct(tmp0_desc, 13) ? true : !(value.pinned == null)) {
      tmp1_output.ys(tmp0_desc, 13, BooleanSerializer$getInstance(), value.pinned);
    }
    if (tmp1_output.ct(tmp0_desc, 14) ? true : !(value.webhookId == null)) {
      tmp1_output.ys(tmp0_desc, 14, StringSerializer$getInstance(), value.webhookId);
    }
    if (tmp1_output.ct(tmp0_desc, 15) ? true : !(value.type == null)) {
      tmp1_output.ys(tmp0_desc, 15, IntSerializer$getInstance(), value.type);
    }
    if (tmp1_output.ct(tmp0_desc, 16) ? true : !(value.flags == null)) {
      tmp1_output.ys(tmp0_desc, 16, IntSerializer$getInstance(), value.flags);
    }
    if (tmp1_output.ct(tmp0_desc, 17) ? true : !contentDeepEquals(value.components, null)) {
      tmp1_output.ys(tmp0_desc, 17, tmp2_cached[17].n1(), value.components);
    }
    if (tmp1_output.ct(tmp0_desc, 18) ? true : !(value.guildId == null)) {
      tmp1_output.ys(tmp0_desc, 18, StringSerializer$getInstance(), value.guildId);
    }
    if (tmp1_output.ct(tmp0_desc, 19) ? true : !(value.member == null)) {
      tmp1_output.ys(tmp0_desc, 19, GuildMember$$serializer$getInstance(), value.member);
    }
    if (tmp1_output.ct(tmp0_desc, 20) ? true : !(value.messageReference == null)) {
      tmp1_output.ys(tmp0_desc, 20, MessageReference$$serializer$getInstance(), value.messageReference);
    }
    if (tmp1_output.ct(tmp0_desc, 21) ? true : !(value.referencedMessage == null)) {
      tmp1_output.ys(tmp0_desc, 21, Message$$serializer$getInstance(), value.referencedMessage);
    }
    if (tmp1_output.ct(tmp0_desc, 22) ? true : !(value.position == null)) {
      tmp1_output.ys(tmp0_desc, 22, IntSerializer$getInstance(), value.position);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(Message$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t5h(encoder, tmp instanceof Message ? tmp : THROW_CCE());
  };
  protoOf(Message$$serializer).fo = function (decoder) {
    var tmp0_desc = this.s5h_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_local10 = null;
    var tmp15_local11 = null;
    var tmp16_local12 = null;
    var tmp17_local13 = null;
    var tmp18_local14 = null;
    var tmp19_local15 = null;
    var tmp20_local16 = null;
    var tmp21_local17 = null;
    var tmp22_local18 = null;
    var tmp23_local19 = null;
    var tmp24_local20 = null;
    var tmp25_local21 = null;
    var tmp26_local22 = null;
    var tmp27_input = decoder.fr(tmp0_desc);
    var tmp28_cached = Message$Companion$getInstance().r5h_1;
    if (tmp27_input.vr()) {
      tmp4_local0 = tmp27_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp27_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp27_input.tr(tmp0_desc, 2, User$$serializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp27_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp27_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp27_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp27_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp27_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp27_input.tr(tmp0_desc, 8, tmp28_cached[8].n1(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp27_input.tr(tmp0_desc, 9, tmp28_cached[9].n1(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
      tmp14_local10 = tmp27_input.tr(tmp0_desc, 10, tmp28_cached[10].n1(), tmp14_local10);
      tmp3_bitMask0 = tmp3_bitMask0 | 1024;
      tmp15_local11 = tmp27_input.tr(tmp0_desc, 11, tmp28_cached[11].n1(), tmp15_local11);
      tmp3_bitMask0 = tmp3_bitMask0 | 2048;
      tmp16_local12 = tmp27_input.tr(tmp0_desc, 12, tmp28_cached[12].n1(), tmp16_local12);
      tmp3_bitMask0 = tmp3_bitMask0 | 4096;
      tmp17_local13 = tmp27_input.tr(tmp0_desc, 13, BooleanSerializer$getInstance(), tmp17_local13);
      tmp3_bitMask0 = tmp3_bitMask0 | 8192;
      tmp18_local14 = tmp27_input.tr(tmp0_desc, 14, StringSerializer$getInstance(), tmp18_local14);
      tmp3_bitMask0 = tmp3_bitMask0 | 16384;
      tmp19_local15 = tmp27_input.tr(tmp0_desc, 15, IntSerializer$getInstance(), tmp19_local15);
      tmp3_bitMask0 = tmp3_bitMask0 | 32768;
      tmp20_local16 = tmp27_input.tr(tmp0_desc, 16, IntSerializer$getInstance(), tmp20_local16);
      tmp3_bitMask0 = tmp3_bitMask0 | 65536;
      tmp21_local17 = tmp27_input.tr(tmp0_desc, 17, tmp28_cached[17].n1(), tmp21_local17);
      tmp3_bitMask0 = tmp3_bitMask0 | 131072;
      tmp22_local18 = tmp27_input.tr(tmp0_desc, 18, StringSerializer$getInstance(), tmp22_local18);
      tmp3_bitMask0 = tmp3_bitMask0 | 262144;
      tmp23_local19 = tmp27_input.tr(tmp0_desc, 19, GuildMember$$serializer$getInstance(), tmp23_local19);
      tmp3_bitMask0 = tmp3_bitMask0 | 524288;
      tmp24_local20 = tmp27_input.tr(tmp0_desc, 20, MessageReference$$serializer$getInstance(), tmp24_local20);
      tmp3_bitMask0 = tmp3_bitMask0 | 1048576;
      tmp25_local21 = tmp27_input.tr(tmp0_desc, 21, Message$$serializer$getInstance(), tmp25_local21);
      tmp3_bitMask0 = tmp3_bitMask0 | 2097152;
      tmp26_local22 = tmp27_input.tr(tmp0_desc, 22, IntSerializer$getInstance(), tmp26_local22);
      tmp3_bitMask0 = tmp3_bitMask0 | 4194304;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp27_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp27_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp27_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp27_input.tr(tmp0_desc, 2, User$$serializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp27_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp27_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp27_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp27_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp27_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp27_input.tr(tmp0_desc, 8, tmp28_cached[8].n1(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp27_input.tr(tmp0_desc, 9, tmp28_cached[9].n1(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          case 10:
            tmp14_local10 = tmp27_input.tr(tmp0_desc, 10, tmp28_cached[10].n1(), tmp14_local10);
            tmp3_bitMask0 = tmp3_bitMask0 | 1024;
            break;
          case 11:
            tmp15_local11 = tmp27_input.tr(tmp0_desc, 11, tmp28_cached[11].n1(), tmp15_local11);
            tmp3_bitMask0 = tmp3_bitMask0 | 2048;
            break;
          case 12:
            tmp16_local12 = tmp27_input.tr(tmp0_desc, 12, tmp28_cached[12].n1(), tmp16_local12);
            tmp3_bitMask0 = tmp3_bitMask0 | 4096;
            break;
          case 13:
            tmp17_local13 = tmp27_input.tr(tmp0_desc, 13, BooleanSerializer$getInstance(), tmp17_local13);
            tmp3_bitMask0 = tmp3_bitMask0 | 8192;
            break;
          case 14:
            tmp18_local14 = tmp27_input.tr(tmp0_desc, 14, StringSerializer$getInstance(), tmp18_local14);
            tmp3_bitMask0 = tmp3_bitMask0 | 16384;
            break;
          case 15:
            tmp19_local15 = tmp27_input.tr(tmp0_desc, 15, IntSerializer$getInstance(), tmp19_local15);
            tmp3_bitMask0 = tmp3_bitMask0 | 32768;
            break;
          case 16:
            tmp20_local16 = tmp27_input.tr(tmp0_desc, 16, IntSerializer$getInstance(), tmp20_local16);
            tmp3_bitMask0 = tmp3_bitMask0 | 65536;
            break;
          case 17:
            tmp21_local17 = tmp27_input.tr(tmp0_desc, 17, tmp28_cached[17].n1(), tmp21_local17);
            tmp3_bitMask0 = tmp3_bitMask0 | 131072;
            break;
          case 18:
            tmp22_local18 = tmp27_input.tr(tmp0_desc, 18, StringSerializer$getInstance(), tmp22_local18);
            tmp3_bitMask0 = tmp3_bitMask0 | 262144;
            break;
          case 19:
            tmp23_local19 = tmp27_input.tr(tmp0_desc, 19, GuildMember$$serializer$getInstance(), tmp23_local19);
            tmp3_bitMask0 = tmp3_bitMask0 | 524288;
            break;
          case 20:
            tmp24_local20 = tmp27_input.tr(tmp0_desc, 20, MessageReference$$serializer$getInstance(), tmp24_local20);
            tmp3_bitMask0 = tmp3_bitMask0 | 1048576;
            break;
          case 21:
            tmp25_local21 = tmp27_input.tr(tmp0_desc, 21, Message$$serializer$getInstance(), tmp25_local21);
            tmp3_bitMask0 = tmp3_bitMask0 | 2097152;
            break;
          case 22:
            tmp26_local22 = tmp27_input.tr(tmp0_desc, 22, IntSerializer$getInstance(), tmp26_local22);
            tmp3_bitMask0 = tmp3_bitMask0 | 4194304;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp27_input.gr(tmp0_desc);
    return Message$Message_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, tmp14_local10, tmp15_local11, tmp16_local12, tmp17_local13, tmp18_local14, tmp19_local15, tmp20_local16, tmp21_local17, tmp22_local18, tmp23_local19, tmp24_local20, tmp25_local21, tmp26_local22, null);
  };
  protoOf(Message$$serializer).do = function () {
    return this.s5h_1;
  };
  protoOf(Message$$serializer).dz = function () {
    var tmp0_cached = Message$Companion$getInstance().r5h_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(User$$serializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(tmp0_cached[8].n1()), get_nullable(tmp0_cached[9].n1()), get_nullable(tmp0_cached[10].n1()), get_nullable(tmp0_cached[11].n1()), get_nullable(tmp0_cached[12].n1()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(tmp0_cached[17].n1()), get_nullable(StringSerializer$getInstance()), get_nullable(GuildMember$$serializer$getInstance()), get_nullable(MessageReference$$serializer$getInstance()), get_nullable(Message$$serializer$getInstance()), get_nullable(IntSerializer$getInstance())];
  };
  function Message$Message_init_$Init$(seen0, id, channelId, author, content, timestamp, editedTimestamp, tts, mentionEveryone, mentions, mentionRoles, attachments, embeds, reactions, pinned, webhookId, type, flags, components, guildId, member, messageReference, referencedMessage, position, serializationConstructorMarker, $this) {
    Message$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Message$$serializer$getInstance().s5h_1);
    }
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.channelId = null;
    else
      $this.channelId = channelId;
    if (0 === (seen0 & 4))
      $this.author = null;
    else
      $this.author = author;
    if (0 === (seen0 & 8))
      $this.content = null;
    else
      $this.content = content;
    if (0 === (seen0 & 16))
      $this.timestamp = null;
    else
      $this.timestamp = timestamp;
    if (0 === (seen0 & 32))
      $this.editedTimestamp = null;
    else
      $this.editedTimestamp = editedTimestamp;
    if (0 === (seen0 & 64))
      $this.tts = null;
    else
      $this.tts = tts;
    if (0 === (seen0 & 128))
      $this.mentionEveryone = null;
    else
      $this.mentionEveryone = mentionEveryone;
    if (0 === (seen0 & 256))
      $this.mentions = null;
    else
      $this.mentions = mentions;
    if (0 === (seen0 & 512))
      $this.mentionRoles = null;
    else
      $this.mentionRoles = mentionRoles;
    if (0 === (seen0 & 1024))
      $this.attachments = null;
    else
      $this.attachments = attachments;
    if (0 === (seen0 & 2048))
      $this.embeds = null;
    else
      $this.embeds = embeds;
    if (0 === (seen0 & 4096))
      $this.reactions = null;
    else
      $this.reactions = reactions;
    if (0 === (seen0 & 8192))
      $this.pinned = null;
    else
      $this.pinned = pinned;
    if (0 === (seen0 & 16384))
      $this.webhookId = null;
    else
      $this.webhookId = webhookId;
    if (0 === (seen0 & 32768))
      $this.type = null;
    else
      $this.type = type;
    if (0 === (seen0 & 65536))
      $this.flags = null;
    else
      $this.flags = flags;
    if (0 === (seen0 & 131072))
      $this.components = null;
    else
      $this.components = components;
    if (0 === (seen0 & 262144))
      $this.guildId = null;
    else
      $this.guildId = guildId;
    if (0 === (seen0 & 524288))
      $this.member = null;
    else
      $this.member = member;
    if (0 === (seen0 & 1048576))
      $this.messageReference = null;
    else
      $this.messageReference = messageReference;
    if (0 === (seen0 & 2097152))
      $this.referencedMessage = null;
    else
      $this.referencedMessage = referencedMessage;
    if (0 === (seen0 & 4194304))
      $this.position = null;
    else
      $this.position = position;
    return $this;
  }
  function Message$Message_init_$Create$(seen0, id, channelId, author, content, timestamp, editedTimestamp, tts, mentionEveryone, mentions, mentionRoles, attachments, embeds, reactions, pinned, webhookId, type, flags, components, guildId, member, messageReference, referencedMessage, position, serializationConstructorMarker) {
    return Message$Message_init_$Init$(seen0, id, channelId, author, content, timestamp, editedTimestamp, tts, mentionEveryone, mentions, mentionRoles, attachments, embeds, reactions, pinned, webhookId, type, flags, components, guildId, member, messageReference, referencedMessage, position, serializationConstructorMarker, objectCreate(protoOf(Message)));
  }
  function Message() {
    Message$Companion$getInstance();
    Message$static_init();
    this.id = null;
    this.channelId = null;
    this.author = null;
    this.content = null;
    this.timestamp = null;
    this.editedTimestamp = null;
    this.tts = null;
    this.mentionEveryone = null;
    this.mentions = null;
    this.mentionRoles = null;
    this.attachments = null;
    this.embeds = null;
    this.reactions = null;
    this.pinned = null;
    this.webhookId = null;
    this.type = null;
    this.flags = null;
    this.components = null;
    this.guildId = null;
    this.member = null;
    this.messageReference = null;
    this.referencedMessage = null;
    this.position = null;
  }
  protoOf(Message).e5b = function (_set____db54di) {
    this.id = _set____db54di;
  };
  protoOf(Message).f5b = function () {
    return this.id;
  };
  protoOf(Message).u5h = function (_set____db54di) {
    this.channelId = _set____db54di;
  };
  protoOf(Message).n5a = function () {
    return this.channelId;
  };
  protoOf(Message).v5h = function (_set____db54di) {
    this.author = _set____db54di;
  };
  protoOf(Message).z5d = function () {
    return this.author;
  };
  protoOf(Message).o5a = function (_set____db54di) {
    this.content = _set____db54di;
  };
  protoOf(Message).p1b = function () {
    return this.content;
  };
  protoOf(Message).k5d = function (_set____db54di) {
    this.timestamp = _set____db54di;
  };
  protoOf(Message).l5d = function () {
    return this.timestamp;
  };
  protoOf(Message).w5h = function (_set____db54di) {
    this.editedTimestamp = _set____db54di;
  };
  protoOf(Message).x5h = function () {
    return this.editedTimestamp;
  };
  protoOf(Message).p5a = function (_set____db54di) {
    this.tts = _set____db54di;
  };
  protoOf(Message).q5a = function () {
    return this.tts;
  };
  protoOf(Message).y5h = function (_set____db54di) {
    this.mentionEveryone = _set____db54di;
  };
  protoOf(Message).z5h = function () {
    return this.mentionEveryone;
  };
  protoOf(Message).a5i = function (_set____db54di) {
    this.mentions = _set____db54di;
  };
  protoOf(Message).b5i = function () {
    return this.mentions;
  };
  protoOf(Message).c5i = function (_set____db54di) {
    this.mentionRoles = _set____db54di;
  };
  protoOf(Message).d5i = function () {
    return this.mentionRoles;
  };
  protoOf(Message).e5i = function (_set____db54di) {
    this.attachments = _set____db54di;
  };
  protoOf(Message).f5i = function () {
    return this.attachments;
  };
  protoOf(Message).g5i = function (_set____db54di) {
    this.embeds = _set____db54di;
  };
  protoOf(Message).h5i = function () {
    return this.embeds;
  };
  protoOf(Message).i5i = function (_set____db54di) {
    this.reactions = _set____db54di;
  };
  protoOf(Message).j5i = function () {
    return this.reactions;
  };
  protoOf(Message).k5i = function (_set____db54di) {
    this.pinned = _set____db54di;
  };
  protoOf(Message).l5i = function () {
    return this.pinned;
  };
  protoOf(Message).m5i = function (_set____db54di) {
    this.webhookId = _set____db54di;
  };
  protoOf(Message).n5i = function () {
    return this.webhookId;
  };
  protoOf(Message).b5c = function (_set____db54di) {
    this.type = _set____db54di;
  };
  protoOf(Message).c5c = function () {
    return this.type;
  };
  protoOf(Message).l5h = function (_set____db54di) {
    this.flags = _set____db54di;
  };
  protoOf(Message).m5h = function () {
    return this.flags;
  };
  protoOf(Message).o5i = function (_set____db54di) {
    this.components = _set____db54di;
  };
  protoOf(Message).p5i = function () {
    return this.components;
  };
  protoOf(Message).d5c = function (_set____db54di) {
    this.guildId = _set____db54di;
  };
  protoOf(Message).e5c = function () {
    return this.guildId;
  };
  protoOf(Message).q5i = function (_set____db54di) {
    this.member = _set____db54di;
  };
  protoOf(Message).r5i = function () {
    return this.member;
  };
  protoOf(Message).s5i = function (_set____db54di) {
    this.messageReference = _set____db54di;
  };
  protoOf(Message).t5i = function () {
    return this.messageReference;
  };
  protoOf(Message).u5i = function (_set____db54di) {
    this.referencedMessage = _set____db54di;
  };
  protoOf(Message).v5i = function () {
    return this.referencedMessage;
  };
  protoOf(Message).f5c = function (_set____db54di) {
    this.position = _set____db54di;
  };
  protoOf(Message).g5c = function () {
    return this.position;
  };
  var MessageReference$Companion$instance;
  var MessageReference$$serializer$instance;
  function MessageReference$$serializer$getInstance() {
    if (MessageReference$$serializer$instance == null)
      new MessageReference$$serializer();
    return MessageReference$$serializer$instance;
  }
  function MessageReference$Companion() {
  }
  function MessageReference$$serializer() {
    MessageReference$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.MessageReference', this, 5);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('messageId', true);
    tmp0_serialDesc.oy('channelId', true);
    tmp0_serialDesc.oy('guildId', true);
    tmp0_serialDesc.oy('failIfNotExists', true);
    this.w5i_1 = tmp0_serialDesc;
  }
  protoOf(MessageReference$$serializer).x5i = function (encoder, value) {
    var tmp0_desc = this.w5i_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.type == null)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.type);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.messageId == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.messageId);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.channelId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.channelId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.guildId == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.guildId);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.failIfNotExists == null)) {
      tmp1_output.ys(tmp0_desc, 4, BooleanSerializer$getInstance(), value.failIfNotExists);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(MessageReference$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.x5i(encoder, tmp instanceof MessageReference ? tmp : THROW_CCE());
  };
  protoOf(MessageReference$$serializer).fo = function (decoder) {
    var tmp0_desc = this.w5i_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.fr(tmp0_desc);
    if (tmp9_input.vr()) {
      tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.gr(tmp0_desc);
    return MessageReference$MessageReference_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf(MessageReference$$serializer).do = function () {
    return this.w5i_1;
  };
  protoOf(MessageReference$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function MessageReference$MessageReference_init_$Init$(seen0, type, messageId, channelId, guildId, failIfNotExists, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, MessageReference$$serializer$getInstance().w5i_1);
    }
    if (0 === (seen0 & 1))
      $this.type = null;
    else
      $this.type = type;
    if (0 === (seen0 & 2))
      $this.messageId = null;
    else
      $this.messageId = messageId;
    if (0 === (seen0 & 4))
      $this.channelId = null;
    else
      $this.channelId = channelId;
    if (0 === (seen0 & 8))
      $this.guildId = null;
    else
      $this.guildId = guildId;
    if (0 === (seen0 & 16))
      $this.failIfNotExists = null;
    else
      $this.failIfNotExists = failIfNotExists;
    return $this;
  }
  function MessageReference$MessageReference_init_$Create$(seen0, type, messageId, channelId, guildId, failIfNotExists, serializationConstructorMarker) {
    return MessageReference$MessageReference_init_$Init$(seen0, type, messageId, channelId, guildId, failIfNotExists, serializationConstructorMarker, objectCreate(protoOf(MessageReference)));
  }
  function MessageReference() {
    this.type = null;
    this.messageId = null;
    this.channelId = null;
    this.guildId = null;
    this.failIfNotExists = null;
  }
  protoOf(MessageReference).b5c = function (_set____db54di) {
    this.type = _set____db54di;
  };
  protoOf(MessageReference).c5c = function () {
    return this.type;
  };
  protoOf(MessageReference).y5i = function (_set____db54di) {
    this.messageId = _set____db54di;
  };
  protoOf(MessageReference).w5a = function () {
    return this.messageId;
  };
  protoOf(MessageReference).u5h = function (_set____db54di) {
    this.channelId = _set____db54di;
  };
  protoOf(MessageReference).n5a = function () {
    return this.channelId;
  };
  protoOf(MessageReference).d5c = function (_set____db54di) {
    this.guildId = _set____db54di;
  };
  protoOf(MessageReference).e5c = function () {
    return this.guildId;
  };
  protoOf(MessageReference).z5i = function (_set____db54di) {
    this.failIfNotExists = _set____db54di;
  };
  protoOf(MessageReference).a5j = function () {
    return this.failIfNotExists;
  };
  var MessageComponent$Companion$instance;
  var MessageComponent$static_init_state;
  function MessageComponent$static_init() {
    var state = MessageComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(MessageComponent);
    }
    MessageComponent$static_init_state = 0;
    try {
      if (MessageComponent$Companion$instance == null)
        new MessageComponent$Companion();
    } catch ($p) {
      var reason = $p;
      MessageComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function MessageComponent$Companion() {
  }
  protoOf(MessageComponent$Companion).r1b = function () {
    return MessageComponentSerializer$getInstance();
  };
  protoOf(MessageComponent$Companion).oz = function (typeParamsSerializers) {
    return this.r1b();
  };
  function MessageComponent() {
  }
  var ActionRowComponent$Companion$instance;
  function ActionRowComponent$Companion$getInstance() {
    ActionRowComponent$static_init();
    return ActionRowComponent$Companion$instance;
  }
  function ActionRowComponent$Companion$ActionRowComponent$Companion$$childSerializers$_anonymous__15s4b2() {
    return new ReferenceArraySerializer(getKClass(MessageComponent), MessageComponentSerializer$getInstance());
  }
  var ActionRowComponent$$serializer$instance;
  function ActionRowComponent$$serializer$getInstance() {
    if (ActionRowComponent$$serializer$instance == null)
      new ActionRowComponent$$serializer();
    return ActionRowComponent$$serializer$instance;
  }
  var ActionRowComponent$static_init_state;
  function ActionRowComponent$static_init() {
    var state = ActionRowComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ActionRowComponent);
    }
    ActionRowComponent$static_init_state = 0;
    try {
      if (ActionRowComponent$Companion$instance == null)
        new ActionRowComponent$Companion();
    } catch ($p) {
      var reason = $p;
      ActionRowComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ActionRowComponent$Companion() {
    ActionRowComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.c5j_1 = [null, null, lazy(tmp, ActionRowComponent$Companion$ActionRowComponent$Companion$$childSerializers$_anonymous__15s4b2)];
  }
  function ActionRowComponent$$serializer() {
    ActionRowComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.ActionRowComponent', this, 3);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('components', true);
    this.d5j_1 = tmp0_serialDesc;
  }
  protoOf(ActionRowComponent$$serializer).e5j = function (encoder, value) {
    var tmp0_desc = this.d5j_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = ActionRowComponent$Companion$getInstance().c5j_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.f5j_1 === 1)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.f5j_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.g5j_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.g5j_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !contentDeepEquals(value.components, null)) {
      tmp1_output.ys(tmp0_desc, 2, tmp2_cached[2].n1(), value.components);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ActionRowComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.e5j(encoder, tmp instanceof ActionRowComponent ? tmp : THROW_CCE());
  };
  protoOf(ActionRowComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.d5j_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    var tmp8_cached = ActionRowComponent$Companion$getInstance().c5j_1;
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, tmp8_cached[2].n1(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, tmp8_cached[2].n1(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return ActionRowComponent$ActionRowComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(ActionRowComponent$$serializer).do = function () {
    return this.d5j_1;
  };
  protoOf(ActionRowComponent$$serializer).dz = function () {
    var tmp0_cached = ActionRowComponent$Companion$getInstance().c5j_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(tmp0_cached[2].n1())];
  };
  function ActionRowComponent$ActionRowComponent_init_$Init$(seen0, type, id, components, serializationConstructorMarker, $this) {
    ActionRowComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, ActionRowComponent$$serializer$getInstance().d5j_1);
    }
    if (0 === (seen0 & 1))
      $this.f5j_1 = 1;
    else
      $this.f5j_1 = type;
    if (0 === (seen0 & 2))
      $this.g5j_1 = null;
    else
      $this.g5j_1 = id;
    if (0 === (seen0 & 4))
      $this.components = null;
    else
      $this.components = components;
    return $this;
  }
  function ActionRowComponent$ActionRowComponent_init_$Create$(seen0, type, id, components, serializationConstructorMarker) {
    return ActionRowComponent$ActionRowComponent_init_$Init$(seen0, type, id, components, serializationConstructorMarker, objectCreate(protoOf(ActionRowComponent)));
  }
  function ActionRowComponent() {
    ActionRowComponent$Companion$getInstance();
    ActionRowComponent$static_init();
    this.f5j_1 = 1;
    this.g5j_1 = null;
    this.components = null;
  }
  protoOf(ActionRowComponent).b5c = function (_set____db54di) {
    this.f5j_1 = _set____db54di;
  };
  protoOf(ActionRowComponent).c5c = function () {
    return this.f5j_1;
  };
  protoOf(ActionRowComponent).b5j = function (_set____db54di) {
    this.g5j_1 = _set____db54di;
  };
  protoOf(ActionRowComponent).f5b = function () {
    return this.g5j_1;
  };
  protoOf(ActionRowComponent).o5i = function (_set____db54di) {
    this.components = _set____db54di;
  };
  protoOf(ActionRowComponent).p5i = function () {
    return this.components;
  };
  var ButtonComponent$Companion$instance;
  var ButtonComponent$$serializer$instance;
  function ButtonComponent$$serializer$getInstance() {
    if (ButtonComponent$$serializer$instance == null)
      new ButtonComponent$$serializer();
    return ButtonComponent$$serializer$instance;
  }
  function ButtonComponent$Companion() {
  }
  function ButtonComponent$$serializer() {
    ButtonComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.ButtonComponent', this, 9);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('style', true);
    tmp0_serialDesc.oy('label', true);
    tmp0_serialDesc.oy('emoji', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('skuId', true);
    tmp0_serialDesc.oy('url', true);
    tmp0_serialDesc.oy('disabled', true);
    this.h5j_1 = tmp0_serialDesc;
  }
  protoOf(ButtonComponent$$serializer).i5j = function (encoder, value) {
    var tmp0_desc = this.h5j_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.j5j_1 === 2)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.j5j_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.k5j_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.k5j_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.style == null)) {
      tmp1_output.ys(tmp0_desc, 2, IntSerializer$getInstance(), value.style);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.label == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.label);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.emoji == null)) {
      tmp1_output.ys(tmp0_desc, 4, Emoji$$serializer$getInstance(), value.emoji);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 5, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.skuId == null)) {
      tmp1_output.ys(tmp0_desc, 6, StringSerializer$getInstance(), value.skuId);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.url == null)) {
      tmp1_output.ys(tmp0_desc, 7, StringSerializer$getInstance(), value.url);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.disabled == null)) {
      tmp1_output.ys(tmp0_desc, 8, BooleanSerializer$getInstance(), value.disabled);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ButtonComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.i5j(encoder, tmp instanceof ButtonComponent ? tmp : THROW_CCE());
  };
  protoOf(ButtonComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.h5j_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_input = decoder.fr(tmp0_desc);
    if (tmp13_input.vr()) {
      tmp4_local0 = tmp13_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp13_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp13_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp13_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp13_input.tr(tmp0_desc, 4, Emoji$$serializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp13_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp13_input.tr(tmp0_desc, 6, StringSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp13_input.tr(tmp0_desc, 7, StringSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp13_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp13_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp13_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp13_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp13_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp13_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp13_input.tr(tmp0_desc, 4, Emoji$$serializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp13_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp13_input.tr(tmp0_desc, 6, StringSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp13_input.tr(tmp0_desc, 7, StringSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp13_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp13_input.gr(tmp0_desc);
    return ButtonComponent$ButtonComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, null);
  };
  protoOf(ButtonComponent$$serializer).do = function () {
    return this.h5j_1;
  };
  protoOf(ButtonComponent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(Emoji$$serializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function ButtonComponent$ButtonComponent_init_$Init$(seen0, type, id, style, label, emoji, customId, skuId, url, disabled, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, ButtonComponent$$serializer$getInstance().h5j_1);
    }
    if (0 === (seen0 & 1))
      $this.j5j_1 = 2;
    else
      $this.j5j_1 = type;
    if (0 === (seen0 & 2))
      $this.k5j_1 = null;
    else
      $this.k5j_1 = id;
    if (0 === (seen0 & 4))
      $this.style = null;
    else
      $this.style = style;
    if (0 === (seen0 & 8))
      $this.label = null;
    else
      $this.label = label;
    if (0 === (seen0 & 16))
      $this.emoji = null;
    else
      $this.emoji = emoji;
    if (0 === (seen0 & 32))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 64))
      $this.skuId = null;
    else
      $this.skuId = skuId;
    if (0 === (seen0 & 128))
      $this.url = null;
    else
      $this.url = url;
    if (0 === (seen0 & 256))
      $this.disabled = null;
    else
      $this.disabled = disabled;
    return $this;
  }
  function ButtonComponent$ButtonComponent_init_$Create$(seen0, type, id, style, label, emoji, customId, skuId, url, disabled, serializationConstructorMarker) {
    return ButtonComponent$ButtonComponent_init_$Init$(seen0, type, id, style, label, emoji, customId, skuId, url, disabled, serializationConstructorMarker, objectCreate(protoOf(ButtonComponent)));
  }
  function ButtonComponent() {
    this.j5j_1 = 2;
    this.k5j_1 = null;
    this.style = null;
    this.label = null;
    this.emoji = null;
    this.customId = null;
    this.skuId = null;
    this.url = null;
    this.disabled = null;
  }
  protoOf(ButtonComponent).b5c = function (_set____db54di) {
    this.j5j_1 = _set____db54di;
  };
  protoOf(ButtonComponent).c5c = function () {
    return this.j5j_1;
  };
  protoOf(ButtonComponent).b5j = function (_set____db54di) {
    this.k5j_1 = _set____db54di;
  };
  protoOf(ButtonComponent).f5b = function () {
    return this.k5j_1;
  };
  protoOf(ButtonComponent).l5j = function (_set____db54di) {
    this.style = _set____db54di;
  };
  protoOf(ButtonComponent).m5j = function () {
    return this.style;
  };
  protoOf(ButtonComponent).n5j = function (_set____db54di) {
    this.label = _set____db54di;
  };
  protoOf(ButtonComponent).o5j = function () {
    return this.label;
  };
  protoOf(ButtonComponent).p5j = function (_set____db54di) {
    this.emoji = _set____db54di;
  };
  protoOf(ButtonComponent).q5j = function () {
    return this.emoji;
  };
  protoOf(ButtonComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(ButtonComponent).s5j = function () {
    return this.customId;
  };
  protoOf(ButtonComponent).t5j = function (_set____db54di) {
    this.skuId = _set____db54di;
  };
  protoOf(ButtonComponent).u5j = function () {
    return this.skuId;
  };
  protoOf(ButtonComponent).b5b = function (_set____db54di) {
    this.url = _set____db54di;
  };
  protoOf(ButtonComponent).p3w = function () {
    return this.url;
  };
  protoOf(ButtonComponent).v5j = function (_set____db54di) {
    this.disabled = _set____db54di;
  };
  protoOf(ButtonComponent).w5j = function () {
    return this.disabled;
  };
  var StringSelectComponent$Companion$instance;
  function StringSelectComponent$Companion$getInstance() {
    StringSelectComponent$static_init();
    return StringSelectComponent$Companion$instance;
  }
  function StringSelectComponent$Companion$StringSelectComponent$Companion$$childSerializers$_anonymous__xa0urq() {
    return new ReferenceArraySerializer(getKClass(SelectOption), SelectOption$$serializer$getInstance());
  }
  function StringSelectComponent$Companion$StringSelectComponent$Companion$$childSerializers$_anonymous__xa0urq_0() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var StringSelectComponent$$serializer$instance;
  function StringSelectComponent$$serializer$getInstance() {
    if (StringSelectComponent$$serializer$instance == null)
      new StringSelectComponent$$serializer();
    return StringSelectComponent$$serializer$instance;
  }
  var StringSelectComponent$static_init_state;
  function StringSelectComponent$static_init() {
    var state = StringSelectComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(StringSelectComponent);
    }
    StringSelectComponent$static_init_state = 0;
    try {
      if (StringSelectComponent$Companion$instance == null)
        new StringSelectComponent$Companion();
    } catch ($p) {
      var reason = $p;
      StringSelectComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function StringSelectComponent$Companion() {
    StringSelectComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_0 = lazy(tmp, StringSelectComponent$Companion$StringSelectComponent$Companion$$childSerializers$_anonymous__xa0urq);
    var tmp_1 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.x5j_1 = [null, null, null, tmp_0, null, null, null, null, null, lazy(tmp_1, StringSelectComponent$Companion$StringSelectComponent$Companion$$childSerializers$_anonymous__xa0urq_0)];
  }
  function StringSelectComponent$$serializer() {
    StringSelectComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.StringSelectComponent', this, 10);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('options', true);
    tmp0_serialDesc.oy('placeholder', true);
    tmp0_serialDesc.oy('minValues', true);
    tmp0_serialDesc.oy('maxValues', true);
    tmp0_serialDesc.oy('required', true);
    tmp0_serialDesc.oy('disabled', true);
    tmp0_serialDesc.oy('values', true);
    this.y5j_1 = tmp0_serialDesc;
  }
  protoOf(StringSelectComponent$$serializer).z5j = function (encoder, value) {
    var tmp0_desc = this.y5j_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = StringSelectComponent$Companion$getInstance().x5j_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.a5k_1 === 3)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.a5k_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.b5k_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.b5k_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !contentDeepEquals(value.options, null)) {
      tmp1_output.ys(tmp0_desc, 3, tmp2_cached[3].n1(), value.options);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.placeholder == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.placeholder);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.minValues == null)) {
      tmp1_output.ys(tmp0_desc, 5, IntSerializer$getInstance(), value.minValues);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.maxValues == null)) {
      tmp1_output.ys(tmp0_desc, 6, IntSerializer$getInstance(), value.maxValues);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.required == null)) {
      tmp1_output.ys(tmp0_desc, 7, BooleanSerializer$getInstance(), value.required);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.disabled == null)) {
      tmp1_output.ys(tmp0_desc, 8, BooleanSerializer$getInstance(), value.disabled);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !contentDeepEquals(value.values, null)) {
      tmp1_output.ys(tmp0_desc, 9, tmp2_cached[9].n1(), value.values);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(StringSelectComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.z5j(encoder, tmp instanceof StringSelectComponent ? tmp : THROW_CCE());
  };
  protoOf(StringSelectComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.y5j_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_input = decoder.fr(tmp0_desc);
    var tmp15_cached = StringSelectComponent$Companion$getInstance().x5j_1;
    if (tmp14_input.vr()) {
      tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, tmp15_cached[3].n1(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, tmp15_cached[9].n1(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp14_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, tmp15_cached[3].n1(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, tmp15_cached[9].n1(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp14_input.gr(tmp0_desc);
    return StringSelectComponent$StringSelectComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, null);
  };
  protoOf(StringSelectComponent$$serializer).do = function () {
    return this.y5j_1;
  };
  protoOf(StringSelectComponent$$serializer).dz = function () {
    var tmp0_cached = StringSelectComponent$Companion$getInstance().x5j_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[3].n1()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(tmp0_cached[9].n1())];
  };
  function StringSelectComponent$StringSelectComponent_init_$Init$(seen0, type, id, customId, options, placeholder, minValues, maxValues, required, disabled, values, serializationConstructorMarker, $this) {
    StringSelectComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, StringSelectComponent$$serializer$getInstance().y5j_1);
    }
    if (0 === (seen0 & 1))
      $this.a5k_1 = 3;
    else
      $this.a5k_1 = type;
    if (0 === (seen0 & 2))
      $this.b5k_1 = null;
    else
      $this.b5k_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.options = null;
    else
      $this.options = options;
    if (0 === (seen0 & 16))
      $this.placeholder = null;
    else
      $this.placeholder = placeholder;
    if (0 === (seen0 & 32))
      $this.minValues = null;
    else
      $this.minValues = minValues;
    if (0 === (seen0 & 64))
      $this.maxValues = null;
    else
      $this.maxValues = maxValues;
    if (0 === (seen0 & 128))
      $this.required = null;
    else
      $this.required = required;
    if (0 === (seen0 & 256))
      $this.disabled = null;
    else
      $this.disabled = disabled;
    if (0 === (seen0 & 512))
      $this.values = null;
    else
      $this.values = values;
    return $this;
  }
  function StringSelectComponent$StringSelectComponent_init_$Create$(seen0, type, id, customId, options, placeholder, minValues, maxValues, required, disabled, values, serializationConstructorMarker) {
    return StringSelectComponent$StringSelectComponent_init_$Init$(seen0, type, id, customId, options, placeholder, minValues, maxValues, required, disabled, values, serializationConstructorMarker, objectCreate(protoOf(StringSelectComponent)));
  }
  function StringSelectComponent() {
    StringSelectComponent$Companion$getInstance();
    StringSelectComponent$static_init();
    this.a5k_1 = 3;
    this.b5k_1 = null;
    this.customId = null;
    this.options = null;
    this.placeholder = null;
    this.minValues = null;
    this.maxValues = null;
    this.required = null;
    this.disabled = null;
    this.values = null;
  }
  protoOf(StringSelectComponent).b5c = function (_set____db54di) {
    this.a5k_1 = _set____db54di;
  };
  protoOf(StringSelectComponent).c5c = function () {
    return this.a5k_1;
  };
  protoOf(StringSelectComponent).b5j = function (_set____db54di) {
    this.b5k_1 = _set____db54di;
  };
  protoOf(StringSelectComponent).f5b = function () {
    return this.b5k_1;
  };
  protoOf(StringSelectComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(StringSelectComponent).s5j = function () {
    return this.customId;
  };
  protoOf(StringSelectComponent).c5k = function (_set____db54di) {
    this.options = _set____db54di;
  };
  protoOf(StringSelectComponent).d5k = function () {
    return this.options;
  };
  protoOf(StringSelectComponent).o5e = function (_set____db54di) {
    this.placeholder = _set____db54di;
  };
  protoOf(StringSelectComponent).p5e = function () {
    return this.placeholder;
  };
  protoOf(StringSelectComponent).e5k = function (_set____db54di) {
    this.minValues = _set____db54di;
  };
  protoOf(StringSelectComponent).f5k = function () {
    return this.minValues;
  };
  protoOf(StringSelectComponent).g5k = function (_set____db54di) {
    this.maxValues = _set____db54di;
  };
  protoOf(StringSelectComponent).h5k = function () {
    return this.maxValues;
  };
  protoOf(StringSelectComponent).i5k = function (_set____db54di) {
    this.required = _set____db54di;
  };
  protoOf(StringSelectComponent).j5k = function () {
    return this.required;
  };
  protoOf(StringSelectComponent).v5j = function (_set____db54di) {
    this.disabled = _set____db54di;
  };
  protoOf(StringSelectComponent).w5j = function () {
    return this.disabled;
  };
  protoOf(StringSelectComponent).k5k = function (_set____db54di) {
    this.values = _set____db54di;
  };
  protoOf(StringSelectComponent).p2 = function () {
    return this.values;
  };
  var TextInputComponent$Companion$instance;
  var TextInputComponent$$serializer$instance;
  function TextInputComponent$$serializer$getInstance() {
    if (TextInputComponent$$serializer$instance == null)
      new TextInputComponent$$serializer();
    return TextInputComponent$$serializer$instance;
  }
  function TextInputComponent$Companion() {
  }
  function TextInputComponent$$serializer() {
    TextInputComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.TextInputComponent', this, 10);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('style', true);
    tmp0_serialDesc.oy('label', true);
    tmp0_serialDesc.oy('minLength', true);
    tmp0_serialDesc.oy('maxLength', true);
    tmp0_serialDesc.oy('required', true);
    tmp0_serialDesc.oy('value', true);
    tmp0_serialDesc.oy('placeholder', true);
    this.l5k_1 = tmp0_serialDesc;
  }
  protoOf(TextInputComponent$$serializer).m5k = function (encoder, value) {
    var tmp0_desc = this.l5k_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.n5k_1 === 4)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.n5k_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.o5k_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.o5k_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.style == null)) {
      tmp1_output.ys(tmp0_desc, 3, IntSerializer$getInstance(), value.style);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.label == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.label);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.minLength == null)) {
      tmp1_output.ys(tmp0_desc, 5, IntSerializer$getInstance(), value.minLength);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.maxLength == null)) {
      tmp1_output.ys(tmp0_desc, 6, IntSerializer$getInstance(), value.maxLength);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.required == null)) {
      tmp1_output.ys(tmp0_desc, 7, BooleanSerializer$getInstance(), value.required);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.value == null)) {
      tmp1_output.ys(tmp0_desc, 8, StringSerializer$getInstance(), value.value);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !(value.placeholder == null)) {
      tmp1_output.ys(tmp0_desc, 9, StringSerializer$getInstance(), value.placeholder);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(TextInputComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.m5k(encoder, tmp instanceof TextInputComponent ? tmp : THROW_CCE());
  };
  protoOf(TextInputComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.l5k_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_input = decoder.fr(tmp0_desc);
    if (tmp14_input.vr()) {
      tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, StringSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, StringSerializer$getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp14_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, StringSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, StringSerializer$getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp14_input.gr(tmp0_desc);
    return TextInputComponent$TextInputComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, null);
  };
  protoOf(TextInputComponent$$serializer).do = function () {
    return this.l5k_1;
  };
  protoOf(TextInputComponent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function TextInputComponent$TextInputComponent_init_$Init$(seen0, type, id, customId, style, label, minLength, maxLength, required, value, placeholder, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, TextInputComponent$$serializer$getInstance().l5k_1);
    }
    if (0 === (seen0 & 1))
      $this.n5k_1 = 4;
    else
      $this.n5k_1 = type;
    if (0 === (seen0 & 2))
      $this.o5k_1 = null;
    else
      $this.o5k_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.style = null;
    else
      $this.style = style;
    if (0 === (seen0 & 16))
      $this.label = null;
    else
      $this.label = label;
    if (0 === (seen0 & 32))
      $this.minLength = null;
    else
      $this.minLength = minLength;
    if (0 === (seen0 & 64))
      $this.maxLength = null;
    else
      $this.maxLength = maxLength;
    if (0 === (seen0 & 128))
      $this.required = null;
    else
      $this.required = required;
    if (0 === (seen0 & 256))
      $this.value = null;
    else
      $this.value = value;
    if (0 === (seen0 & 512))
      $this.placeholder = null;
    else
      $this.placeholder = placeholder;
    return $this;
  }
  function TextInputComponent$TextInputComponent_init_$Create$(seen0, type, id, customId, style, label, minLength, maxLength, required, value, placeholder, serializationConstructorMarker) {
    return TextInputComponent$TextInputComponent_init_$Init$(seen0, type, id, customId, style, label, minLength, maxLength, required, value, placeholder, serializationConstructorMarker, objectCreate(protoOf(TextInputComponent)));
  }
  function TextInputComponent() {
    this.n5k_1 = 4;
    this.o5k_1 = null;
    this.customId = null;
    this.style = null;
    this.label = null;
    this.minLength = null;
    this.maxLength = null;
    this.required = null;
    this.value = null;
    this.placeholder = null;
  }
  protoOf(TextInputComponent).b5c = function (_set____db54di) {
    this.n5k_1 = _set____db54di;
  };
  protoOf(TextInputComponent).c5c = function () {
    return this.n5k_1;
  };
  protoOf(TextInputComponent).b5j = function (_set____db54di) {
    this.o5k_1 = _set____db54di;
  };
  protoOf(TextInputComponent).f5b = function () {
    return this.o5k_1;
  };
  protoOf(TextInputComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(TextInputComponent).s5j = function () {
    return this.customId;
  };
  protoOf(TextInputComponent).l5j = function (_set____db54di) {
    this.style = _set____db54di;
  };
  protoOf(TextInputComponent).m5j = function () {
    return this.style;
  };
  protoOf(TextInputComponent).n5j = function (_set____db54di) {
    this.label = _set____db54di;
  };
  protoOf(TextInputComponent).o5j = function () {
    return this.label;
  };
  protoOf(TextInputComponent).p5k = function (_set____db54di) {
    this.minLength = _set____db54di;
  };
  protoOf(TextInputComponent).q5k = function () {
    return this.minLength;
  };
  protoOf(TextInputComponent).r5k = function (_set____db54di) {
    this.maxLength = _set____db54di;
  };
  protoOf(TextInputComponent).s5k = function () {
    return this.maxLength;
  };
  protoOf(TextInputComponent).i5k = function (_set____db54di) {
    this.required = _set____db54di;
  };
  protoOf(TextInputComponent).j5k = function () {
    return this.required;
  };
  protoOf(TextInputComponent).y5e = function (_set____db54di) {
    this.value = _set____db54di;
  };
  protoOf(TextInputComponent).n1 = function () {
    return this.value;
  };
  protoOf(TextInputComponent).o5e = function (_set____db54di) {
    this.placeholder = _set____db54di;
  };
  protoOf(TextInputComponent).p5e = function () {
    return this.placeholder;
  };
  var UserSelectComponent$Companion$instance;
  function UserSelectComponent$Companion$getInstance() {
    UserSelectComponent$static_init();
    return UserSelectComponent$Companion$instance;
  }
  function UserSelectComponent$Companion$UserSelectComponent$Companion$$childSerializers$_anonymous__7p7f3u() {
    return new ReferenceArraySerializer(getKClass(SelectDefaultValue), SelectDefaultValue$$serializer$getInstance());
  }
  function UserSelectComponent$Companion$UserSelectComponent$Companion$$childSerializers$_anonymous__7p7f3u_0() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var UserSelectComponent$$serializer$instance;
  function UserSelectComponent$$serializer$getInstance() {
    if (UserSelectComponent$$serializer$instance == null)
      new UserSelectComponent$$serializer();
    return UserSelectComponent$$serializer$instance;
  }
  var UserSelectComponent$static_init_state;
  function UserSelectComponent$static_init() {
    var state = UserSelectComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(UserSelectComponent);
    }
    UserSelectComponent$static_init_state = 0;
    try {
      if (UserSelectComponent$Companion$instance == null)
        new UserSelectComponent$Companion();
    } catch ($p) {
      var reason = $p;
      UserSelectComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function UserSelectComponent$Companion() {
    UserSelectComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_0 = lazy(tmp, UserSelectComponent$Companion$UserSelectComponent$Companion$$childSerializers$_anonymous__7p7f3u);
    var tmp_1 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.t5k_1 = [null, null, null, null, tmp_0, null, null, null, null, lazy(tmp_1, UserSelectComponent$Companion$UserSelectComponent$Companion$$childSerializers$_anonymous__7p7f3u_0)];
  }
  function UserSelectComponent$$serializer() {
    UserSelectComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.UserSelectComponent', this, 10);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('placeholder', true);
    tmp0_serialDesc.oy('defaultValues', true);
    tmp0_serialDesc.oy('minValues', true);
    tmp0_serialDesc.oy('maxValues', true);
    tmp0_serialDesc.oy('required', true);
    tmp0_serialDesc.oy('disabled', true);
    tmp0_serialDesc.oy('values', true);
    this.u5k_1 = tmp0_serialDesc;
  }
  protoOf(UserSelectComponent$$serializer).v5k = function (encoder, value) {
    var tmp0_desc = this.u5k_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = UserSelectComponent$Companion$getInstance().t5k_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.w5k_1 === 5)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.w5k_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.x5k_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.x5k_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.placeholder == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.placeholder);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !contentDeepEquals(value.defaultValues, null)) {
      tmp1_output.ys(tmp0_desc, 4, tmp2_cached[4].n1(), value.defaultValues);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.minValues == null)) {
      tmp1_output.ys(tmp0_desc, 5, IntSerializer$getInstance(), value.minValues);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.maxValues == null)) {
      tmp1_output.ys(tmp0_desc, 6, IntSerializer$getInstance(), value.maxValues);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.required == null)) {
      tmp1_output.ys(tmp0_desc, 7, BooleanSerializer$getInstance(), value.required);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.disabled == null)) {
      tmp1_output.ys(tmp0_desc, 8, BooleanSerializer$getInstance(), value.disabled);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !contentDeepEquals(value.values, null)) {
      tmp1_output.ys(tmp0_desc, 9, tmp2_cached[9].n1(), value.values);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(UserSelectComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.v5k(encoder, tmp instanceof UserSelectComponent ? tmp : THROW_CCE());
  };
  protoOf(UserSelectComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.u5k_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_input = decoder.fr(tmp0_desc);
    var tmp15_cached = UserSelectComponent$Companion$getInstance().t5k_1;
    if (tmp14_input.vr()) {
      tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, tmp15_cached[4].n1(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, tmp15_cached[9].n1(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp14_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, tmp15_cached[4].n1(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, tmp15_cached[9].n1(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp14_input.gr(tmp0_desc);
    return UserSelectComponent$UserSelectComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, null);
  };
  protoOf(UserSelectComponent$$serializer).do = function () {
    return this.u5k_1;
  };
  protoOf(UserSelectComponent$$serializer).dz = function () {
    var tmp0_cached = UserSelectComponent$Companion$getInstance().t5k_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[4].n1()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(tmp0_cached[9].n1())];
  };
  function UserSelectComponent$UserSelectComponent_init_$Init$(seen0, type, id, customId, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker, $this) {
    UserSelectComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, UserSelectComponent$$serializer$getInstance().u5k_1);
    }
    if (0 === (seen0 & 1))
      $this.w5k_1 = 5;
    else
      $this.w5k_1 = type;
    if (0 === (seen0 & 2))
      $this.x5k_1 = null;
    else
      $this.x5k_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.placeholder = null;
    else
      $this.placeholder = placeholder;
    if (0 === (seen0 & 16))
      $this.defaultValues = null;
    else
      $this.defaultValues = defaultValues;
    if (0 === (seen0 & 32))
      $this.minValues = null;
    else
      $this.minValues = minValues;
    if (0 === (seen0 & 64))
      $this.maxValues = null;
    else
      $this.maxValues = maxValues;
    if (0 === (seen0 & 128))
      $this.required = null;
    else
      $this.required = required;
    if (0 === (seen0 & 256))
      $this.disabled = null;
    else
      $this.disabled = disabled;
    if (0 === (seen0 & 512))
      $this.values = null;
    else
      $this.values = values;
    return $this;
  }
  function UserSelectComponent$UserSelectComponent_init_$Create$(seen0, type, id, customId, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker) {
    return UserSelectComponent$UserSelectComponent_init_$Init$(seen0, type, id, customId, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker, objectCreate(protoOf(UserSelectComponent)));
  }
  function UserSelectComponent() {
    UserSelectComponent$Companion$getInstance();
    UserSelectComponent$static_init();
    this.w5k_1 = 5;
    this.x5k_1 = null;
    this.customId = null;
    this.placeholder = null;
    this.defaultValues = null;
    this.minValues = null;
    this.maxValues = null;
    this.required = null;
    this.disabled = null;
    this.values = null;
  }
  protoOf(UserSelectComponent).b5c = function (_set____db54di) {
    this.w5k_1 = _set____db54di;
  };
  protoOf(UserSelectComponent).c5c = function () {
    return this.w5k_1;
  };
  protoOf(UserSelectComponent).b5j = function (_set____db54di) {
    this.x5k_1 = _set____db54di;
  };
  protoOf(UserSelectComponent).f5b = function () {
    return this.x5k_1;
  };
  protoOf(UserSelectComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(UserSelectComponent).s5j = function () {
    return this.customId;
  };
  protoOf(UserSelectComponent).o5e = function (_set____db54di) {
    this.placeholder = _set____db54di;
  };
  protoOf(UserSelectComponent).p5e = function () {
    return this.placeholder;
  };
  protoOf(UserSelectComponent).y5k = function (_set____db54di) {
    this.defaultValues = _set____db54di;
  };
  protoOf(UserSelectComponent).z5k = function () {
    return this.defaultValues;
  };
  protoOf(UserSelectComponent).e5k = function (_set____db54di) {
    this.minValues = _set____db54di;
  };
  protoOf(UserSelectComponent).f5k = function () {
    return this.minValues;
  };
  protoOf(UserSelectComponent).g5k = function (_set____db54di) {
    this.maxValues = _set____db54di;
  };
  protoOf(UserSelectComponent).h5k = function () {
    return this.maxValues;
  };
  protoOf(UserSelectComponent).i5k = function (_set____db54di) {
    this.required = _set____db54di;
  };
  protoOf(UserSelectComponent).j5k = function () {
    return this.required;
  };
  protoOf(UserSelectComponent).v5j = function (_set____db54di) {
    this.disabled = _set____db54di;
  };
  protoOf(UserSelectComponent).w5j = function () {
    return this.disabled;
  };
  protoOf(UserSelectComponent).k5k = function (_set____db54di) {
    this.values = _set____db54di;
  };
  protoOf(UserSelectComponent).p2 = function () {
    return this.values;
  };
  var RoleSelectComponent$Companion$instance;
  function RoleSelectComponent$Companion$getInstance() {
    RoleSelectComponent$static_init();
    return RoleSelectComponent$Companion$instance;
  }
  function RoleSelectComponent$Companion$RoleSelectComponent$Companion$$childSerializers$_anonymous__mu5dlc() {
    return new ReferenceArraySerializer(getKClass(SelectDefaultValue), SelectDefaultValue$$serializer$getInstance());
  }
  function RoleSelectComponent$Companion$RoleSelectComponent$Companion$$childSerializers$_anonymous__mu5dlc_0() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var RoleSelectComponent$$serializer$instance;
  function RoleSelectComponent$$serializer$getInstance() {
    if (RoleSelectComponent$$serializer$instance == null)
      new RoleSelectComponent$$serializer();
    return RoleSelectComponent$$serializer$instance;
  }
  var RoleSelectComponent$static_init_state;
  function RoleSelectComponent$static_init() {
    var state = RoleSelectComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(RoleSelectComponent);
    }
    RoleSelectComponent$static_init_state = 0;
    try {
      if (RoleSelectComponent$Companion$instance == null)
        new RoleSelectComponent$Companion();
    } catch ($p) {
      var reason = $p;
      RoleSelectComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function RoleSelectComponent$Companion() {
    RoleSelectComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_0 = lazy(tmp, RoleSelectComponent$Companion$RoleSelectComponent$Companion$$childSerializers$_anonymous__mu5dlc);
    var tmp_1 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.a5l_1 = [null, null, null, null, tmp_0, null, null, null, null, lazy(tmp_1, RoleSelectComponent$Companion$RoleSelectComponent$Companion$$childSerializers$_anonymous__mu5dlc_0)];
  }
  function RoleSelectComponent$$serializer() {
    RoleSelectComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.RoleSelectComponent', this, 10);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('placeholder', true);
    tmp0_serialDesc.oy('defaultValues', true);
    tmp0_serialDesc.oy('minValues', true);
    tmp0_serialDesc.oy('maxValues', true);
    tmp0_serialDesc.oy('required', true);
    tmp0_serialDesc.oy('disabled', true);
    tmp0_serialDesc.oy('values', true);
    this.b5l_1 = tmp0_serialDesc;
  }
  protoOf(RoleSelectComponent$$serializer).c5l = function (encoder, value) {
    var tmp0_desc = this.b5l_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = RoleSelectComponent$Companion$getInstance().a5l_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.d5l_1 === 6)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.d5l_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.e5l_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.e5l_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.placeholder == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.placeholder);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !contentDeepEquals(value.defaultValues, null)) {
      tmp1_output.ys(tmp0_desc, 4, tmp2_cached[4].n1(), value.defaultValues);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.minValues == null)) {
      tmp1_output.ys(tmp0_desc, 5, IntSerializer$getInstance(), value.minValues);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.maxValues == null)) {
      tmp1_output.ys(tmp0_desc, 6, IntSerializer$getInstance(), value.maxValues);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.required == null)) {
      tmp1_output.ys(tmp0_desc, 7, BooleanSerializer$getInstance(), value.required);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.disabled == null)) {
      tmp1_output.ys(tmp0_desc, 8, BooleanSerializer$getInstance(), value.disabled);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !contentDeepEquals(value.values, null)) {
      tmp1_output.ys(tmp0_desc, 9, tmp2_cached[9].n1(), value.values);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(RoleSelectComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.c5l(encoder, tmp instanceof RoleSelectComponent ? tmp : THROW_CCE());
  };
  protoOf(RoleSelectComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.b5l_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_input = decoder.fr(tmp0_desc);
    var tmp15_cached = RoleSelectComponent$Companion$getInstance().a5l_1;
    if (tmp14_input.vr()) {
      tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, tmp15_cached[4].n1(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, tmp15_cached[9].n1(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp14_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, tmp15_cached[4].n1(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, tmp15_cached[9].n1(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp14_input.gr(tmp0_desc);
    return RoleSelectComponent$RoleSelectComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, null);
  };
  protoOf(RoleSelectComponent$$serializer).do = function () {
    return this.b5l_1;
  };
  protoOf(RoleSelectComponent$$serializer).dz = function () {
    var tmp0_cached = RoleSelectComponent$Companion$getInstance().a5l_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[4].n1()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(tmp0_cached[9].n1())];
  };
  function RoleSelectComponent$RoleSelectComponent_init_$Init$(seen0, type, id, customId, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker, $this) {
    RoleSelectComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, RoleSelectComponent$$serializer$getInstance().b5l_1);
    }
    if (0 === (seen0 & 1))
      $this.d5l_1 = 6;
    else
      $this.d5l_1 = type;
    if (0 === (seen0 & 2))
      $this.e5l_1 = null;
    else
      $this.e5l_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.placeholder = null;
    else
      $this.placeholder = placeholder;
    if (0 === (seen0 & 16))
      $this.defaultValues = null;
    else
      $this.defaultValues = defaultValues;
    if (0 === (seen0 & 32))
      $this.minValues = null;
    else
      $this.minValues = minValues;
    if (0 === (seen0 & 64))
      $this.maxValues = null;
    else
      $this.maxValues = maxValues;
    if (0 === (seen0 & 128))
      $this.required = null;
    else
      $this.required = required;
    if (0 === (seen0 & 256))
      $this.disabled = null;
    else
      $this.disabled = disabled;
    if (0 === (seen0 & 512))
      $this.values = null;
    else
      $this.values = values;
    return $this;
  }
  function RoleSelectComponent$RoleSelectComponent_init_$Create$(seen0, type, id, customId, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker) {
    return RoleSelectComponent$RoleSelectComponent_init_$Init$(seen0, type, id, customId, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker, objectCreate(protoOf(RoleSelectComponent)));
  }
  function RoleSelectComponent() {
    RoleSelectComponent$Companion$getInstance();
    RoleSelectComponent$static_init();
    this.d5l_1 = 6;
    this.e5l_1 = null;
    this.customId = null;
    this.placeholder = null;
    this.defaultValues = null;
    this.minValues = null;
    this.maxValues = null;
    this.required = null;
    this.disabled = null;
    this.values = null;
  }
  protoOf(RoleSelectComponent).b5c = function (_set____db54di) {
    this.d5l_1 = _set____db54di;
  };
  protoOf(RoleSelectComponent).c5c = function () {
    return this.d5l_1;
  };
  protoOf(RoleSelectComponent).b5j = function (_set____db54di) {
    this.e5l_1 = _set____db54di;
  };
  protoOf(RoleSelectComponent).f5b = function () {
    return this.e5l_1;
  };
  protoOf(RoleSelectComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(RoleSelectComponent).s5j = function () {
    return this.customId;
  };
  protoOf(RoleSelectComponent).o5e = function (_set____db54di) {
    this.placeholder = _set____db54di;
  };
  protoOf(RoleSelectComponent).p5e = function () {
    return this.placeholder;
  };
  protoOf(RoleSelectComponent).y5k = function (_set____db54di) {
    this.defaultValues = _set____db54di;
  };
  protoOf(RoleSelectComponent).z5k = function () {
    return this.defaultValues;
  };
  protoOf(RoleSelectComponent).e5k = function (_set____db54di) {
    this.minValues = _set____db54di;
  };
  protoOf(RoleSelectComponent).f5k = function () {
    return this.minValues;
  };
  protoOf(RoleSelectComponent).g5k = function (_set____db54di) {
    this.maxValues = _set____db54di;
  };
  protoOf(RoleSelectComponent).h5k = function () {
    return this.maxValues;
  };
  protoOf(RoleSelectComponent).i5k = function (_set____db54di) {
    this.required = _set____db54di;
  };
  protoOf(RoleSelectComponent).j5k = function () {
    return this.required;
  };
  protoOf(RoleSelectComponent).v5j = function (_set____db54di) {
    this.disabled = _set____db54di;
  };
  protoOf(RoleSelectComponent).w5j = function () {
    return this.disabled;
  };
  protoOf(RoleSelectComponent).k5k = function (_set____db54di) {
    this.values = _set____db54di;
  };
  protoOf(RoleSelectComponent).p2 = function () {
    return this.values;
  };
  var MentionableSelectComponent$Companion$instance;
  function MentionableSelectComponent$Companion$getInstance() {
    MentionableSelectComponent$static_init();
    return MentionableSelectComponent$Companion$instance;
  }
  function MentionableSelectComponent$Companion$MentionableSelectComponent$Companion$$childSerializers$_anonymous__dny0jy() {
    return new ReferenceArraySerializer(getKClass(SelectDefaultValue), SelectDefaultValue$$serializer$getInstance());
  }
  function MentionableSelectComponent$Companion$MentionableSelectComponent$Companion$$childSerializers$_anonymous__dny0jy_0() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var MentionableSelectComponent$$serializer$instance;
  function MentionableSelectComponent$$serializer$getInstance() {
    if (MentionableSelectComponent$$serializer$instance == null)
      new MentionableSelectComponent$$serializer();
    return MentionableSelectComponent$$serializer$instance;
  }
  var MentionableSelectComponent$static_init_state;
  function MentionableSelectComponent$static_init() {
    var state = MentionableSelectComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(MentionableSelectComponent);
    }
    MentionableSelectComponent$static_init_state = 0;
    try {
      if (MentionableSelectComponent$Companion$instance == null)
        new MentionableSelectComponent$Companion();
    } catch ($p) {
      var reason = $p;
      MentionableSelectComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function MentionableSelectComponent$Companion() {
    MentionableSelectComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_0 = lazy(tmp, MentionableSelectComponent$Companion$MentionableSelectComponent$Companion$$childSerializers$_anonymous__dny0jy);
    var tmp_1 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.f5l_1 = [null, null, null, null, tmp_0, null, null, null, null, lazy(tmp_1, MentionableSelectComponent$Companion$MentionableSelectComponent$Companion$$childSerializers$_anonymous__dny0jy_0)];
  }
  function MentionableSelectComponent$$serializer() {
    MentionableSelectComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.MentionableSelectComponent', this, 10);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('placeholder', true);
    tmp0_serialDesc.oy('defaultValues', true);
    tmp0_serialDesc.oy('minValues', true);
    tmp0_serialDesc.oy('maxValues', true);
    tmp0_serialDesc.oy('required', true);
    tmp0_serialDesc.oy('disabled', true);
    tmp0_serialDesc.oy('values', true);
    this.g5l_1 = tmp0_serialDesc;
  }
  protoOf(MentionableSelectComponent$$serializer).h5l = function (encoder, value) {
    var tmp0_desc = this.g5l_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = MentionableSelectComponent$Companion$getInstance().f5l_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.i5l_1 === 7)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.i5l_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.j5l_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.j5l_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.placeholder == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.placeholder);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !contentDeepEquals(value.defaultValues, null)) {
      tmp1_output.ys(tmp0_desc, 4, tmp2_cached[4].n1(), value.defaultValues);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.minValues == null)) {
      tmp1_output.ys(tmp0_desc, 5, IntSerializer$getInstance(), value.minValues);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.maxValues == null)) {
      tmp1_output.ys(tmp0_desc, 6, IntSerializer$getInstance(), value.maxValues);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.required == null)) {
      tmp1_output.ys(tmp0_desc, 7, BooleanSerializer$getInstance(), value.required);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.disabled == null)) {
      tmp1_output.ys(tmp0_desc, 8, BooleanSerializer$getInstance(), value.disabled);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !contentDeepEquals(value.values, null)) {
      tmp1_output.ys(tmp0_desc, 9, tmp2_cached[9].n1(), value.values);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(MentionableSelectComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.h5l(encoder, tmp instanceof MentionableSelectComponent ? tmp : THROW_CCE());
  };
  protoOf(MentionableSelectComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.g5l_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_input = decoder.fr(tmp0_desc);
    var tmp15_cached = MentionableSelectComponent$Companion$getInstance().f5l_1;
    if (tmp14_input.vr()) {
      tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, tmp15_cached[4].n1(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, tmp15_cached[9].n1(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp14_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, tmp15_cached[4].n1(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, tmp15_cached[9].n1(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp14_input.gr(tmp0_desc);
    return MentionableSelectComponent$MentionableSelectComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, null);
  };
  protoOf(MentionableSelectComponent$$serializer).do = function () {
    return this.g5l_1;
  };
  protoOf(MentionableSelectComponent$$serializer).dz = function () {
    var tmp0_cached = MentionableSelectComponent$Companion$getInstance().f5l_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[4].n1()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(tmp0_cached[9].n1())];
  };
  function MentionableSelectComponent$MentionableSelectComponent_init_$Init$(seen0, type, id, customId, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker, $this) {
    MentionableSelectComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, MentionableSelectComponent$$serializer$getInstance().g5l_1);
    }
    if (0 === (seen0 & 1))
      $this.i5l_1 = 7;
    else
      $this.i5l_1 = type;
    if (0 === (seen0 & 2))
      $this.j5l_1 = null;
    else
      $this.j5l_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.placeholder = null;
    else
      $this.placeholder = placeholder;
    if (0 === (seen0 & 16))
      $this.defaultValues = null;
    else
      $this.defaultValues = defaultValues;
    if (0 === (seen0 & 32))
      $this.minValues = null;
    else
      $this.minValues = minValues;
    if (0 === (seen0 & 64))
      $this.maxValues = null;
    else
      $this.maxValues = maxValues;
    if (0 === (seen0 & 128))
      $this.required = null;
    else
      $this.required = required;
    if (0 === (seen0 & 256))
      $this.disabled = null;
    else
      $this.disabled = disabled;
    if (0 === (seen0 & 512))
      $this.values = null;
    else
      $this.values = values;
    return $this;
  }
  function MentionableSelectComponent$MentionableSelectComponent_init_$Create$(seen0, type, id, customId, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker) {
    return MentionableSelectComponent$MentionableSelectComponent_init_$Init$(seen0, type, id, customId, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker, objectCreate(protoOf(MentionableSelectComponent)));
  }
  function MentionableSelectComponent() {
    MentionableSelectComponent$Companion$getInstance();
    MentionableSelectComponent$static_init();
    this.i5l_1 = 7;
    this.j5l_1 = null;
    this.customId = null;
    this.placeholder = null;
    this.defaultValues = null;
    this.minValues = null;
    this.maxValues = null;
    this.required = null;
    this.disabled = null;
    this.values = null;
  }
  protoOf(MentionableSelectComponent).b5c = function (_set____db54di) {
    this.i5l_1 = _set____db54di;
  };
  protoOf(MentionableSelectComponent).c5c = function () {
    return this.i5l_1;
  };
  protoOf(MentionableSelectComponent).b5j = function (_set____db54di) {
    this.j5l_1 = _set____db54di;
  };
  protoOf(MentionableSelectComponent).f5b = function () {
    return this.j5l_1;
  };
  protoOf(MentionableSelectComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(MentionableSelectComponent).s5j = function () {
    return this.customId;
  };
  protoOf(MentionableSelectComponent).o5e = function (_set____db54di) {
    this.placeholder = _set____db54di;
  };
  protoOf(MentionableSelectComponent).p5e = function () {
    return this.placeholder;
  };
  protoOf(MentionableSelectComponent).y5k = function (_set____db54di) {
    this.defaultValues = _set____db54di;
  };
  protoOf(MentionableSelectComponent).z5k = function () {
    return this.defaultValues;
  };
  protoOf(MentionableSelectComponent).e5k = function (_set____db54di) {
    this.minValues = _set____db54di;
  };
  protoOf(MentionableSelectComponent).f5k = function () {
    return this.minValues;
  };
  protoOf(MentionableSelectComponent).g5k = function (_set____db54di) {
    this.maxValues = _set____db54di;
  };
  protoOf(MentionableSelectComponent).h5k = function () {
    return this.maxValues;
  };
  protoOf(MentionableSelectComponent).i5k = function (_set____db54di) {
    this.required = _set____db54di;
  };
  protoOf(MentionableSelectComponent).j5k = function () {
    return this.required;
  };
  protoOf(MentionableSelectComponent).v5j = function (_set____db54di) {
    this.disabled = _set____db54di;
  };
  protoOf(MentionableSelectComponent).w5j = function () {
    return this.disabled;
  };
  protoOf(MentionableSelectComponent).k5k = function (_set____db54di) {
    this.values = _set____db54di;
  };
  protoOf(MentionableSelectComponent).p2 = function () {
    return this.values;
  };
  var ChannelSelectComponent$Companion$instance;
  function ChannelSelectComponent$Companion$getInstance() {
    ChannelSelectComponent$static_init();
    return ChannelSelectComponent$Companion$instance;
  }
  function ChannelSelectComponent$Companion$ChannelSelectComponent$Companion$$childSerializers$_anonymous__q975wu() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().ob(), IntSerializer$getInstance());
  }
  function ChannelSelectComponent$Companion$ChannelSelectComponent$Companion$$childSerializers$_anonymous__q975wu_0() {
    return new ReferenceArraySerializer(getKClass(SelectDefaultValue), SelectDefaultValue$$serializer$getInstance());
  }
  function ChannelSelectComponent$Companion$ChannelSelectComponent$Companion$$childSerializers$_anonymous__q975wu_1() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var ChannelSelectComponent$$serializer$instance;
  function ChannelSelectComponent$$serializer$getInstance() {
    if (ChannelSelectComponent$$serializer$instance == null)
      new ChannelSelectComponent$$serializer();
    return ChannelSelectComponent$$serializer$instance;
  }
  var ChannelSelectComponent$static_init_state;
  function ChannelSelectComponent$static_init() {
    var state = ChannelSelectComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelSelectComponent);
    }
    ChannelSelectComponent$static_init_state = 0;
    try {
      if (ChannelSelectComponent$Companion$instance == null)
        new ChannelSelectComponent$Companion();
    } catch ($p) {
      var reason = $p;
      ChannelSelectComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ChannelSelectComponent$Companion() {
    ChannelSelectComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_0 = lazy(tmp, ChannelSelectComponent$Companion$ChannelSelectComponent$Companion$$childSerializers$_anonymous__q975wu);
    var tmp_1 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_2 = lazy(tmp_1, ChannelSelectComponent$Companion$ChannelSelectComponent$Companion$$childSerializers$_anonymous__q975wu_0);
    var tmp_3 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.k5l_1 = [null, null, null, tmp_0, null, tmp_2, null, null, null, null, lazy(tmp_3, ChannelSelectComponent$Companion$ChannelSelectComponent$Companion$$childSerializers$_anonymous__q975wu_1)];
  }
  function ChannelSelectComponent$$serializer() {
    ChannelSelectComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.ChannelSelectComponent', this, 11);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('channelTypes', true);
    tmp0_serialDesc.oy('placeholder', true);
    tmp0_serialDesc.oy('defaultValues', true);
    tmp0_serialDesc.oy('minValues', true);
    tmp0_serialDesc.oy('maxValues', true);
    tmp0_serialDesc.oy('required', true);
    tmp0_serialDesc.oy('disabled', true);
    tmp0_serialDesc.oy('values', true);
    this.l5l_1 = tmp0_serialDesc;
  }
  protoOf(ChannelSelectComponent$$serializer).m5l = function (encoder, value) {
    var tmp0_desc = this.l5l_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = ChannelSelectComponent$Companion$getInstance().k5l_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.n5l_1 === 8)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.n5l_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.o5l_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.o5l_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !contentDeepEquals(value.channelTypes, null)) {
      tmp1_output.ys(tmp0_desc, 3, tmp2_cached[3].n1(), value.channelTypes);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.placeholder == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.placeholder);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !contentDeepEquals(value.defaultValues, null)) {
      tmp1_output.ys(tmp0_desc, 5, tmp2_cached[5].n1(), value.defaultValues);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.minValues == null)) {
      tmp1_output.ys(tmp0_desc, 6, IntSerializer$getInstance(), value.minValues);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.maxValues == null)) {
      tmp1_output.ys(tmp0_desc, 7, IntSerializer$getInstance(), value.maxValues);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.required == null)) {
      tmp1_output.ys(tmp0_desc, 8, BooleanSerializer$getInstance(), value.required);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !(value.disabled == null)) {
      tmp1_output.ys(tmp0_desc, 9, BooleanSerializer$getInstance(), value.disabled);
    }
    if (tmp1_output.ct(tmp0_desc, 10) ? true : !contentDeepEquals(value.values, null)) {
      tmp1_output.ys(tmp0_desc, 10, tmp2_cached[10].n1(), value.values);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ChannelSelectComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.m5l(encoder, tmp instanceof ChannelSelectComponent ? tmp : THROW_CCE());
  };
  protoOf(ChannelSelectComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.l5l_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_local10 = null;
    var tmp15_input = decoder.fr(tmp0_desc);
    var tmp16_cached = ChannelSelectComponent$Companion$getInstance().k5l_1;
    if (tmp15_input.vr()) {
      tmp4_local0 = tmp15_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp15_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp15_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp15_input.tr(tmp0_desc, 3, tmp16_cached[3].n1(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp15_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp15_input.tr(tmp0_desc, 5, tmp16_cached[5].n1(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp15_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp15_input.tr(tmp0_desc, 7, IntSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp15_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp15_input.tr(tmp0_desc, 9, BooleanSerializer$getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
      tmp14_local10 = tmp15_input.tr(tmp0_desc, 10, tmp16_cached[10].n1(), tmp14_local10);
      tmp3_bitMask0 = tmp3_bitMask0 | 1024;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp15_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp15_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp15_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp15_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp15_input.tr(tmp0_desc, 3, tmp16_cached[3].n1(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp15_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp15_input.tr(tmp0_desc, 5, tmp16_cached[5].n1(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp15_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp15_input.tr(tmp0_desc, 7, IntSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp15_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp15_input.tr(tmp0_desc, 9, BooleanSerializer$getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          case 10:
            tmp14_local10 = tmp15_input.tr(tmp0_desc, 10, tmp16_cached[10].n1(), tmp14_local10);
            tmp3_bitMask0 = tmp3_bitMask0 | 1024;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp15_input.gr(tmp0_desc);
    return ChannelSelectComponent$ChannelSelectComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, tmp14_local10, null);
  };
  protoOf(ChannelSelectComponent$$serializer).do = function () {
    return this.l5l_1;
  };
  protoOf(ChannelSelectComponent$$serializer).dz = function () {
    var tmp0_cached = ChannelSelectComponent$Companion$getInstance().k5l_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[3].n1()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[5].n1()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(tmp0_cached[10].n1())];
  };
  function ChannelSelectComponent$ChannelSelectComponent_init_$Init$(seen0, type, id, customId, channelTypes, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker, $this) {
    ChannelSelectComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, ChannelSelectComponent$$serializer$getInstance().l5l_1);
    }
    if (0 === (seen0 & 1))
      $this.n5l_1 = 8;
    else
      $this.n5l_1 = type;
    if (0 === (seen0 & 2))
      $this.o5l_1 = null;
    else
      $this.o5l_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.channelTypes = null;
    else
      $this.channelTypes = channelTypes;
    if (0 === (seen0 & 16))
      $this.placeholder = null;
    else
      $this.placeholder = placeholder;
    if (0 === (seen0 & 32))
      $this.defaultValues = null;
    else
      $this.defaultValues = defaultValues;
    if (0 === (seen0 & 64))
      $this.minValues = null;
    else
      $this.minValues = minValues;
    if (0 === (seen0 & 128))
      $this.maxValues = null;
    else
      $this.maxValues = maxValues;
    if (0 === (seen0 & 256))
      $this.required = null;
    else
      $this.required = required;
    if (0 === (seen0 & 512))
      $this.disabled = null;
    else
      $this.disabled = disabled;
    if (0 === (seen0 & 1024))
      $this.values = null;
    else
      $this.values = values;
    return $this;
  }
  function ChannelSelectComponent$ChannelSelectComponent_init_$Create$(seen0, type, id, customId, channelTypes, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker) {
    return ChannelSelectComponent$ChannelSelectComponent_init_$Init$(seen0, type, id, customId, channelTypes, placeholder, defaultValues, minValues, maxValues, required, disabled, values, serializationConstructorMarker, objectCreate(protoOf(ChannelSelectComponent)));
  }
  function ChannelSelectComponent() {
    ChannelSelectComponent$Companion$getInstance();
    ChannelSelectComponent$static_init();
    this.n5l_1 = 8;
    this.o5l_1 = null;
    this.customId = null;
    this.channelTypes = null;
    this.placeholder = null;
    this.defaultValues = null;
    this.minValues = null;
    this.maxValues = null;
    this.required = null;
    this.disabled = null;
    this.values = null;
  }
  protoOf(ChannelSelectComponent).b5c = function (_set____db54di) {
    this.n5l_1 = _set____db54di;
  };
  protoOf(ChannelSelectComponent).c5c = function () {
    return this.n5l_1;
  };
  protoOf(ChannelSelectComponent).b5j = function (_set____db54di) {
    this.o5l_1 = _set____db54di;
  };
  protoOf(ChannelSelectComponent).f5b = function () {
    return this.o5l_1;
  };
  protoOf(ChannelSelectComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(ChannelSelectComponent).s5j = function () {
    return this.customId;
  };
  protoOf(ChannelSelectComponent).p5l = function (_set____db54di) {
    this.channelTypes = _set____db54di;
  };
  protoOf(ChannelSelectComponent).q5l = function () {
    return this.channelTypes;
  };
  protoOf(ChannelSelectComponent).o5e = function (_set____db54di) {
    this.placeholder = _set____db54di;
  };
  protoOf(ChannelSelectComponent).p5e = function () {
    return this.placeholder;
  };
  protoOf(ChannelSelectComponent).y5k = function (_set____db54di) {
    this.defaultValues = _set____db54di;
  };
  protoOf(ChannelSelectComponent).z5k = function () {
    return this.defaultValues;
  };
  protoOf(ChannelSelectComponent).e5k = function (_set____db54di) {
    this.minValues = _set____db54di;
  };
  protoOf(ChannelSelectComponent).f5k = function () {
    return this.minValues;
  };
  protoOf(ChannelSelectComponent).g5k = function (_set____db54di) {
    this.maxValues = _set____db54di;
  };
  protoOf(ChannelSelectComponent).h5k = function () {
    return this.maxValues;
  };
  protoOf(ChannelSelectComponent).i5k = function (_set____db54di) {
    this.required = _set____db54di;
  };
  protoOf(ChannelSelectComponent).j5k = function () {
    return this.required;
  };
  protoOf(ChannelSelectComponent).v5j = function (_set____db54di) {
    this.disabled = _set____db54di;
  };
  protoOf(ChannelSelectComponent).w5j = function () {
    return this.disabled;
  };
  protoOf(ChannelSelectComponent).k5k = function (_set____db54di) {
    this.values = _set____db54di;
  };
  protoOf(ChannelSelectComponent).p2 = function () {
    return this.values;
  };
  var SectionComponent$Companion$instance;
  function SectionComponent$Companion$getInstance() {
    SectionComponent$static_init();
    return SectionComponent$Companion$instance;
  }
  function SectionComponent$Companion$SectionComponent$Companion$$childSerializers$_anonymous__pzfxwu() {
    return new ReferenceArraySerializer(getKClass(MessageComponent), MessageComponentSerializer$getInstance());
  }
  var SectionComponent$$serializer$instance;
  function SectionComponent$$serializer$getInstance() {
    if (SectionComponent$$serializer$instance == null)
      new SectionComponent$$serializer();
    return SectionComponent$$serializer$instance;
  }
  var SectionComponent$static_init_state;
  function SectionComponent$static_init() {
    var state = SectionComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SectionComponent);
    }
    SectionComponent$static_init_state = 0;
    try {
      if (SectionComponent$Companion$instance == null)
        new SectionComponent$Companion();
    } catch ($p) {
      var reason = $p;
      SectionComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SectionComponent$Companion() {
    SectionComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.r5l_1 = [null, null, lazy(tmp, SectionComponent$Companion$SectionComponent$Companion$$childSerializers$_anonymous__pzfxwu), null];
  }
  function SectionComponent$$serializer() {
    SectionComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.SectionComponent', this, 4);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('components', true);
    tmp0_serialDesc.oy('accessory', true);
    this.s5l_1 = tmp0_serialDesc;
  }
  protoOf(SectionComponent$$serializer).t5l = function (encoder, value) {
    var tmp0_desc = this.s5l_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = SectionComponent$Companion$getInstance().r5l_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.u5l_1 === 9)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.u5l_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.v5l_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.v5l_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !contentDeepEquals(value.components, null)) {
      tmp1_output.ys(tmp0_desc, 2, tmp2_cached[2].n1(), value.components);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.accessory == null)) {
      tmp1_output.ys(tmp0_desc, 3, MessageComponentSerializer$getInstance(), value.accessory);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(SectionComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t5l(encoder, tmp instanceof SectionComponent ? tmp : THROW_CCE());
  };
  protoOf(SectionComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.s5l_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.fr(tmp0_desc);
    var tmp9_cached = SectionComponent$Companion$getInstance().r5l_1;
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, tmp9_cached[2].n1(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, MessageComponentSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, tmp9_cached[2].n1(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, MessageComponentSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return SectionComponent$SectionComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(SectionComponent$$serializer).do = function () {
    return this.s5l_1;
  };
  protoOf(SectionComponent$$serializer).dz = function () {
    var tmp0_cached = SectionComponent$Companion$getInstance().r5l_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(tmp0_cached[2].n1()), get_nullable(MessageComponentSerializer$getInstance())];
  };
  function SectionComponent$SectionComponent_init_$Init$(seen0, type, id, components, accessory, serializationConstructorMarker, $this) {
    SectionComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, SectionComponent$$serializer$getInstance().s5l_1);
    }
    if (0 === (seen0 & 1))
      $this.u5l_1 = 9;
    else
      $this.u5l_1 = type;
    if (0 === (seen0 & 2))
      $this.v5l_1 = null;
    else
      $this.v5l_1 = id;
    if (0 === (seen0 & 4))
      $this.components = null;
    else
      $this.components = components;
    if (0 === (seen0 & 8))
      $this.accessory = null;
    else
      $this.accessory = accessory;
    return $this;
  }
  function SectionComponent$SectionComponent_init_$Create$(seen0, type, id, components, accessory, serializationConstructorMarker) {
    return SectionComponent$SectionComponent_init_$Init$(seen0, type, id, components, accessory, serializationConstructorMarker, objectCreate(protoOf(SectionComponent)));
  }
  function SectionComponent() {
    SectionComponent$Companion$getInstance();
    SectionComponent$static_init();
    this.u5l_1 = 9;
    this.v5l_1 = null;
    this.components = null;
    this.accessory = null;
  }
  protoOf(SectionComponent).b5c = function (_set____db54di) {
    this.u5l_1 = _set____db54di;
  };
  protoOf(SectionComponent).c5c = function () {
    return this.u5l_1;
  };
  protoOf(SectionComponent).b5j = function (_set____db54di) {
    this.v5l_1 = _set____db54di;
  };
  protoOf(SectionComponent).f5b = function () {
    return this.v5l_1;
  };
  protoOf(SectionComponent).o5i = function (_set____db54di) {
    this.components = _set____db54di;
  };
  protoOf(SectionComponent).p5i = function () {
    return this.components;
  };
  protoOf(SectionComponent).w5l = function (_set____db54di) {
    this.accessory = _set____db54di;
  };
  protoOf(SectionComponent).x5l = function () {
    return this.accessory;
  };
  var TextDisplayComponent$Companion$instance;
  var TextDisplayComponent$$serializer$instance;
  function TextDisplayComponent$$serializer$getInstance() {
    if (TextDisplayComponent$$serializer$instance == null)
      new TextDisplayComponent$$serializer();
    return TextDisplayComponent$$serializer$instance;
  }
  function TextDisplayComponent$Companion() {
  }
  function TextDisplayComponent$$serializer() {
    TextDisplayComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.TextDisplayComponent', this, 3);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('content', true);
    this.y5l_1 = tmp0_serialDesc;
  }
  protoOf(TextDisplayComponent$$serializer).z5l = function (encoder, value) {
    var tmp0_desc = this.y5l_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.a5m_1 === 10)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.a5m_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.b5m_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.b5m_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.content == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.content);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(TextDisplayComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.z5l(encoder, tmp instanceof TextDisplayComponent ? tmp : THROW_CCE());
  };
  protoOf(TextDisplayComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.y5l_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return TextDisplayComponent$TextDisplayComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(TextDisplayComponent$$serializer).do = function () {
    return this.y5l_1;
  };
  protoOf(TextDisplayComponent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function TextDisplayComponent$TextDisplayComponent_init_$Init$(seen0, type, id, content, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, TextDisplayComponent$$serializer$getInstance().y5l_1);
    }
    if (0 === (seen0 & 1))
      $this.a5m_1 = 10;
    else
      $this.a5m_1 = type;
    if (0 === (seen0 & 2))
      $this.b5m_1 = null;
    else
      $this.b5m_1 = id;
    if (0 === (seen0 & 4))
      $this.content = null;
    else
      $this.content = content;
    return $this;
  }
  function TextDisplayComponent$TextDisplayComponent_init_$Create$(seen0, type, id, content, serializationConstructorMarker) {
    return TextDisplayComponent$TextDisplayComponent_init_$Init$(seen0, type, id, content, serializationConstructorMarker, objectCreate(protoOf(TextDisplayComponent)));
  }
  function TextDisplayComponent() {
    this.a5m_1 = 10;
    this.b5m_1 = null;
    this.content = null;
  }
  protoOf(TextDisplayComponent).b5c = function (_set____db54di) {
    this.a5m_1 = _set____db54di;
  };
  protoOf(TextDisplayComponent).c5c = function () {
    return this.a5m_1;
  };
  protoOf(TextDisplayComponent).b5j = function (_set____db54di) {
    this.b5m_1 = _set____db54di;
  };
  protoOf(TextDisplayComponent).f5b = function () {
    return this.b5m_1;
  };
  protoOf(TextDisplayComponent).o5a = function (_set____db54di) {
    this.content = _set____db54di;
  };
  protoOf(TextDisplayComponent).p1b = function () {
    return this.content;
  };
  var ThumbnailComponent$Companion$instance;
  var ThumbnailComponent$$serializer$instance;
  function ThumbnailComponent$$serializer$getInstance() {
    if (ThumbnailComponent$$serializer$instance == null)
      new ThumbnailComponent$$serializer();
    return ThumbnailComponent$$serializer$instance;
  }
  function ThumbnailComponent$Companion() {
  }
  function ThumbnailComponent$$serializer() {
    ThumbnailComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.ThumbnailComponent', this, 5);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('media', true);
    tmp0_serialDesc.oy('description', true);
    tmp0_serialDesc.oy('spoiler', true);
    this.c5m_1 = tmp0_serialDesc;
  }
  protoOf(ThumbnailComponent$$serializer).d5m = function (encoder, value) {
    var tmp0_desc = this.c5m_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.e5m_1 === 11)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.e5m_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.f5m_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.f5m_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.media == null)) {
      tmp1_output.ys(tmp0_desc, 2, UnfurledMediaItem$$serializer$getInstance(), value.media);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.description == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.description);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.spoiler == null)) {
      tmp1_output.ys(tmp0_desc, 4, BooleanSerializer$getInstance(), value.spoiler);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ThumbnailComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.d5m(encoder, tmp instanceof ThumbnailComponent ? tmp : THROW_CCE());
  };
  protoOf(ThumbnailComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.c5m_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.fr(tmp0_desc);
    if (tmp9_input.vr()) {
      tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, UnfurledMediaItem$$serializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, UnfurledMediaItem$$serializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.gr(tmp0_desc);
    return ThumbnailComponent$ThumbnailComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf(ThumbnailComponent$$serializer).do = function () {
    return this.c5m_1;
  };
  protoOf(ThumbnailComponent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(UnfurledMediaItem$$serializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function ThumbnailComponent$ThumbnailComponent_init_$Init$(seen0, type, id, media, description, spoiler, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, ThumbnailComponent$$serializer$getInstance().c5m_1);
    }
    if (0 === (seen0 & 1))
      $this.e5m_1 = 11;
    else
      $this.e5m_1 = type;
    if (0 === (seen0 & 2))
      $this.f5m_1 = null;
    else
      $this.f5m_1 = id;
    if (0 === (seen0 & 4))
      $this.media = null;
    else
      $this.media = media;
    if (0 === (seen0 & 8))
      $this.description = null;
    else
      $this.description = description;
    if (0 === (seen0 & 16))
      $this.spoiler = null;
    else
      $this.spoiler = spoiler;
    return $this;
  }
  function ThumbnailComponent$ThumbnailComponent_init_$Create$(seen0, type, id, media, description, spoiler, serializationConstructorMarker) {
    return ThumbnailComponent$ThumbnailComponent_init_$Init$(seen0, type, id, media, description, spoiler, serializationConstructorMarker, objectCreate(protoOf(ThumbnailComponent)));
  }
  function ThumbnailComponent() {
    this.e5m_1 = 11;
    this.f5m_1 = null;
    this.media = null;
    this.description = null;
    this.spoiler = null;
  }
  protoOf(ThumbnailComponent).b5c = function (_set____db54di) {
    this.e5m_1 = _set____db54di;
  };
  protoOf(ThumbnailComponent).c5c = function () {
    return this.e5m_1;
  };
  protoOf(ThumbnailComponent).b5j = function (_set____db54di) {
    this.f5m_1 = _set____db54di;
  };
  protoOf(ThumbnailComponent).f5b = function () {
    return this.f5m_1;
  };
  protoOf(ThumbnailComponent).g5m = function (_set____db54di) {
    this.media = _set____db54di;
  };
  protoOf(ThumbnailComponent).h5m = function () {
    return this.media;
  };
  protoOf(ThumbnailComponent).i5b = function (_set____db54di) {
    this.description = _set____db54di;
  };
  protoOf(ThumbnailComponent).j5b = function () {
    return this.description;
  };
  protoOf(ThumbnailComponent).i5m = function (_set____db54di) {
    this.spoiler = _set____db54di;
  };
  protoOf(ThumbnailComponent).j5m = function () {
    return this.spoiler;
  };
  var MediaGalleryComponent$Companion$instance;
  function MediaGalleryComponent$Companion$getInstance() {
    MediaGalleryComponent$static_init();
    return MediaGalleryComponent$Companion$instance;
  }
  function MediaGalleryComponent$Companion$MediaGalleryComponent$Companion$$childSerializers$_anonymous__9rmqfc() {
    return new ReferenceArraySerializer(getKClass(MediaGalleryItem), MediaGalleryItem$$serializer$getInstance());
  }
  var MediaGalleryComponent$$serializer$instance;
  function MediaGalleryComponent$$serializer$getInstance() {
    if (MediaGalleryComponent$$serializer$instance == null)
      new MediaGalleryComponent$$serializer();
    return MediaGalleryComponent$$serializer$instance;
  }
  var MediaGalleryComponent$static_init_state;
  function MediaGalleryComponent$static_init() {
    var state = MediaGalleryComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(MediaGalleryComponent);
    }
    MediaGalleryComponent$static_init_state = 0;
    try {
      if (MediaGalleryComponent$Companion$instance == null)
        new MediaGalleryComponent$Companion();
    } catch ($p) {
      var reason = $p;
      MediaGalleryComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function MediaGalleryComponent$Companion() {
    MediaGalleryComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.k5m_1 = [null, null, lazy(tmp, MediaGalleryComponent$Companion$MediaGalleryComponent$Companion$$childSerializers$_anonymous__9rmqfc)];
  }
  function MediaGalleryComponent$$serializer() {
    MediaGalleryComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.MediaGalleryComponent', this, 3);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('items', true);
    this.l5m_1 = tmp0_serialDesc;
  }
  protoOf(MediaGalleryComponent$$serializer).m5m = function (encoder, value) {
    var tmp0_desc = this.l5m_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = MediaGalleryComponent$Companion$getInstance().k5m_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.n5m_1 === 12)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.n5m_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.o5m_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.o5m_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !contentDeepEquals(value.items, null)) {
      tmp1_output.ys(tmp0_desc, 2, tmp2_cached[2].n1(), value.items);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(MediaGalleryComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.m5m(encoder, tmp instanceof MediaGalleryComponent ? tmp : THROW_CCE());
  };
  protoOf(MediaGalleryComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.l5m_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    var tmp8_cached = MediaGalleryComponent$Companion$getInstance().k5m_1;
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, tmp8_cached[2].n1(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, tmp8_cached[2].n1(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return MediaGalleryComponent$MediaGalleryComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(MediaGalleryComponent$$serializer).do = function () {
    return this.l5m_1;
  };
  protoOf(MediaGalleryComponent$$serializer).dz = function () {
    var tmp0_cached = MediaGalleryComponent$Companion$getInstance().k5m_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(tmp0_cached[2].n1())];
  };
  function MediaGalleryComponent$MediaGalleryComponent_init_$Init$(seen0, type, id, items, serializationConstructorMarker, $this) {
    MediaGalleryComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, MediaGalleryComponent$$serializer$getInstance().l5m_1);
    }
    if (0 === (seen0 & 1))
      $this.n5m_1 = 12;
    else
      $this.n5m_1 = type;
    if (0 === (seen0 & 2))
      $this.o5m_1 = null;
    else
      $this.o5m_1 = id;
    if (0 === (seen0 & 4))
      $this.items = null;
    else
      $this.items = items;
    return $this;
  }
  function MediaGalleryComponent$MediaGalleryComponent_init_$Create$(seen0, type, id, items, serializationConstructorMarker) {
    return MediaGalleryComponent$MediaGalleryComponent_init_$Init$(seen0, type, id, items, serializationConstructorMarker, objectCreate(protoOf(MediaGalleryComponent)));
  }
  function MediaGalleryComponent() {
    MediaGalleryComponent$Companion$getInstance();
    MediaGalleryComponent$static_init();
    this.n5m_1 = 12;
    this.o5m_1 = null;
    this.items = null;
  }
  protoOf(MediaGalleryComponent).b5c = function (_set____db54di) {
    this.n5m_1 = _set____db54di;
  };
  protoOf(MediaGalleryComponent).c5c = function () {
    return this.n5m_1;
  };
  protoOf(MediaGalleryComponent).b5j = function (_set____db54di) {
    this.o5m_1 = _set____db54di;
  };
  protoOf(MediaGalleryComponent).f5b = function () {
    return this.o5m_1;
  };
  protoOf(MediaGalleryComponent).p5m = function (_set____db54di) {
    this.items = _set____db54di;
  };
  protoOf(MediaGalleryComponent).q5m = function () {
    return this.items;
  };
  var FileComponent$Companion$instance;
  var FileComponent$$serializer$instance;
  function FileComponent$$serializer$getInstance() {
    if (FileComponent$$serializer$instance == null)
      new FileComponent$$serializer();
    return FileComponent$$serializer$instance;
  }
  function FileComponent$Companion() {
  }
  function FileComponent$$serializer() {
    FileComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.FileComponent', this, 6);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('file', true);
    tmp0_serialDesc.oy('spoiler', true);
    tmp0_serialDesc.oy('name', true);
    tmp0_serialDesc.oy('size', true);
    this.r5m_1 = tmp0_serialDesc;
  }
  protoOf(FileComponent$$serializer).s5m = function (encoder, value) {
    var tmp0_desc = this.r5m_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.t5m_1 === 13)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.t5m_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.u5m_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.u5m_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.file == null)) {
      tmp1_output.ys(tmp0_desc, 2, UnfurledMediaItem$$serializer$getInstance(), value.file);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.spoiler == null)) {
      tmp1_output.ys(tmp0_desc, 3, BooleanSerializer$getInstance(), value.spoiler);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.name == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.name);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.size == null)) {
      tmp1_output.ys(tmp0_desc, 5, IntSerializer$getInstance(), value.size);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(FileComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.s5m(encoder, tmp instanceof FileComponent ? tmp : THROW_CCE());
  };
  protoOf(FileComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.r5m_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_input = decoder.fr(tmp0_desc);
    if (tmp10_input.vr()) {
      tmp4_local0 = tmp10_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.tr(tmp0_desc, 2, UnfurledMediaItem$$serializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.tr(tmp0_desc, 2, UnfurledMediaItem$$serializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp10_input.gr(tmp0_desc);
    return FileComponent$FileComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  };
  protoOf(FileComponent$$serializer).do = function () {
    return this.r5m_1;
  };
  protoOf(FileComponent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(UnfurledMediaItem$$serializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance())];
  };
  function FileComponent$FileComponent_init_$Init$(seen0, type, id, file, spoiler, name, size, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, FileComponent$$serializer$getInstance().r5m_1);
    }
    if (0 === (seen0 & 1))
      $this.t5m_1 = 13;
    else
      $this.t5m_1 = type;
    if (0 === (seen0 & 2))
      $this.u5m_1 = null;
    else
      $this.u5m_1 = id;
    if (0 === (seen0 & 4))
      $this.file = null;
    else
      $this.file = file;
    if (0 === (seen0 & 8))
      $this.spoiler = null;
    else
      $this.spoiler = spoiler;
    if (0 === (seen0 & 16))
      $this.name = null;
    else
      $this.name = name;
    if (0 === (seen0 & 32))
      $this.size = null;
    else
      $this.size = size;
    return $this;
  }
  function FileComponent$FileComponent_init_$Create$(seen0, type, id, file, spoiler, name, size, serializationConstructorMarker) {
    return FileComponent$FileComponent_init_$Init$(seen0, type, id, file, spoiler, name, size, serializationConstructorMarker, objectCreate(protoOf(FileComponent)));
  }
  function FileComponent() {
    this.t5m_1 = 13;
    this.u5m_1 = null;
    this.file = null;
    this.spoiler = null;
    this.name = null;
    this.size = null;
  }
  protoOf(FileComponent).b5c = function (_set____db54di) {
    this.t5m_1 = _set____db54di;
  };
  protoOf(FileComponent).c5c = function () {
    return this.t5m_1;
  };
  protoOf(FileComponent).b5j = function (_set____db54di) {
    this.u5m_1 = _set____db54di;
  };
  protoOf(FileComponent).f5b = function () {
    return this.u5m_1;
  };
  protoOf(FileComponent).v5m = function (_set____db54di) {
    this.file = _set____db54di;
  };
  protoOf(FileComponent).w5m = function () {
    return this.file;
  };
  protoOf(FileComponent).i5m = function (_set____db54di) {
    this.spoiler = _set____db54di;
  };
  protoOf(FileComponent).j5m = function () {
    return this.spoiler;
  };
  protoOf(FileComponent).h5c = function (_set____db54di) {
    this.name = _set____db54di;
  };
  protoOf(FileComponent).m = function () {
    return this.name;
  };
  protoOf(FileComponent).l5b = function (_set____db54di) {
    this.size = _set____db54di;
  };
  protoOf(FileComponent).e1 = function () {
    return this.size;
  };
  var SeparatorComponent$Companion$instance;
  var SeparatorComponent$$serializer$instance;
  function SeparatorComponent$$serializer$getInstance() {
    if (SeparatorComponent$$serializer$instance == null)
      new SeparatorComponent$$serializer();
    return SeparatorComponent$$serializer$instance;
  }
  function SeparatorComponent$Companion() {
  }
  function SeparatorComponent$$serializer() {
    SeparatorComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.SeparatorComponent', this, 4);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('divider', true);
    tmp0_serialDesc.oy('spacing', true);
    this.x5m_1 = tmp0_serialDesc;
  }
  protoOf(SeparatorComponent$$serializer).y5m = function (encoder, value) {
    var tmp0_desc = this.x5m_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.z5m_1 === 14)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.z5m_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.a5n_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.a5n_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.divider == null)) {
      tmp1_output.ys(tmp0_desc, 2, BooleanSerializer$getInstance(), value.divider);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.spacing == null)) {
      tmp1_output.ys(tmp0_desc, 3, IntSerializer$getInstance(), value.spacing);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(SeparatorComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.y5m(encoder, tmp instanceof SeparatorComponent ? tmp : THROW_CCE());
  };
  protoOf(SeparatorComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.x5m_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.fr(tmp0_desc);
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return SeparatorComponent$SeparatorComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(SeparatorComponent$$serializer).do = function () {
    return this.x5m_1;
  };
  protoOf(SeparatorComponent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(IntSerializer$getInstance())];
  };
  function SeparatorComponent$SeparatorComponent_init_$Init$(seen0, type, id, divider, spacing, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, SeparatorComponent$$serializer$getInstance().x5m_1);
    }
    if (0 === (seen0 & 1))
      $this.z5m_1 = 14;
    else
      $this.z5m_1 = type;
    if (0 === (seen0 & 2))
      $this.a5n_1 = null;
    else
      $this.a5n_1 = id;
    if (0 === (seen0 & 4))
      $this.divider = null;
    else
      $this.divider = divider;
    if (0 === (seen0 & 8))
      $this.spacing = null;
    else
      $this.spacing = spacing;
    return $this;
  }
  function SeparatorComponent$SeparatorComponent_init_$Create$(seen0, type, id, divider, spacing, serializationConstructorMarker) {
    return SeparatorComponent$SeparatorComponent_init_$Init$(seen0, type, id, divider, spacing, serializationConstructorMarker, objectCreate(protoOf(SeparatorComponent)));
  }
  function SeparatorComponent() {
    this.z5m_1 = 14;
    this.a5n_1 = null;
    this.divider = null;
    this.spacing = null;
  }
  protoOf(SeparatorComponent).b5c = function (_set____db54di) {
    this.z5m_1 = _set____db54di;
  };
  protoOf(SeparatorComponent).c5c = function () {
    return this.z5m_1;
  };
  protoOf(SeparatorComponent).b5j = function (_set____db54di) {
    this.a5n_1 = _set____db54di;
  };
  protoOf(SeparatorComponent).f5b = function () {
    return this.a5n_1;
  };
  protoOf(SeparatorComponent).b5n = function (_set____db54di) {
    this.divider = _set____db54di;
  };
  protoOf(SeparatorComponent).c5n = function () {
    return this.divider;
  };
  protoOf(SeparatorComponent).d5n = function (_set____db54di) {
    this.spacing = _set____db54di;
  };
  protoOf(SeparatorComponent).e5n = function () {
    return this.spacing;
  };
  var ContainerComponent$Companion$instance;
  function ContainerComponent$Companion$getInstance() {
    ContainerComponent$static_init();
    return ContainerComponent$Companion$instance;
  }
  function ContainerComponent$Companion$ContainerComponent$Companion$$childSerializers$_anonymous__p8q38u() {
    return new ReferenceArraySerializer(getKClass(MessageComponent), MessageComponentSerializer$getInstance());
  }
  var ContainerComponent$$serializer$instance;
  function ContainerComponent$$serializer$getInstance() {
    if (ContainerComponent$$serializer$instance == null)
      new ContainerComponent$$serializer();
    return ContainerComponent$$serializer$instance;
  }
  var ContainerComponent$static_init_state;
  function ContainerComponent$static_init() {
    var state = ContainerComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ContainerComponent);
    }
    ContainerComponent$static_init_state = 0;
    try {
      if (ContainerComponent$Companion$instance == null)
        new ContainerComponent$Companion();
    } catch ($p) {
      var reason = $p;
      ContainerComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ContainerComponent$Companion() {
    ContainerComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.f5n_1 = [null, null, lazy(tmp, ContainerComponent$Companion$ContainerComponent$Companion$$childSerializers$_anonymous__p8q38u), null, null];
  }
  function ContainerComponent$$serializer() {
    ContainerComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.ContainerComponent', this, 5);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('components', true);
    tmp0_serialDesc.oy('accentColor', true);
    tmp0_serialDesc.oy('spoiler', true);
    this.g5n_1 = tmp0_serialDesc;
  }
  protoOf(ContainerComponent$$serializer).h5n = function (encoder, value) {
    var tmp0_desc = this.g5n_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = ContainerComponent$Companion$getInstance().f5n_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.i5n_1 === 17)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.i5n_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.j5n_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.j5n_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !contentDeepEquals(value.components, null)) {
      tmp1_output.ys(tmp0_desc, 2, tmp2_cached[2].n1(), value.components);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.accentColor == null)) {
      tmp1_output.ys(tmp0_desc, 3, IntSerializer$getInstance(), value.accentColor);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.spoiler == null)) {
      tmp1_output.ys(tmp0_desc, 4, BooleanSerializer$getInstance(), value.spoiler);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ContainerComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.h5n(encoder, tmp instanceof ContainerComponent ? tmp : THROW_CCE());
  };
  protoOf(ContainerComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.g5n_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.fr(tmp0_desc);
    var tmp10_cached = ContainerComponent$Companion$getInstance().f5n_1;
    if (tmp9_input.vr()) {
      tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, tmp10_cached[2].n1(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, tmp10_cached[2].n1(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.gr(tmp0_desc);
    return ContainerComponent$ContainerComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf(ContainerComponent$$serializer).do = function () {
    return this.g5n_1;
  };
  protoOf(ContainerComponent$$serializer).dz = function () {
    var tmp0_cached = ContainerComponent$Companion$getInstance().f5n_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(tmp0_cached[2].n1()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function ContainerComponent$ContainerComponent_init_$Init$(seen0, type, id, components, accentColor, spoiler, serializationConstructorMarker, $this) {
    ContainerComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, ContainerComponent$$serializer$getInstance().g5n_1);
    }
    if (0 === (seen0 & 1))
      $this.i5n_1 = 17;
    else
      $this.i5n_1 = type;
    if (0 === (seen0 & 2))
      $this.j5n_1 = null;
    else
      $this.j5n_1 = id;
    if (0 === (seen0 & 4))
      $this.components = null;
    else
      $this.components = components;
    if (0 === (seen0 & 8))
      $this.accentColor = null;
    else
      $this.accentColor = accentColor;
    if (0 === (seen0 & 16))
      $this.spoiler = null;
    else
      $this.spoiler = spoiler;
    return $this;
  }
  function ContainerComponent$ContainerComponent_init_$Create$(seen0, type, id, components, accentColor, spoiler, serializationConstructorMarker) {
    return ContainerComponent$ContainerComponent_init_$Init$(seen0, type, id, components, accentColor, spoiler, serializationConstructorMarker, objectCreate(protoOf(ContainerComponent)));
  }
  function ContainerComponent() {
    ContainerComponent$Companion$getInstance();
    ContainerComponent$static_init();
    this.i5n_1 = 17;
    this.j5n_1 = null;
    this.components = null;
    this.accentColor = null;
    this.spoiler = null;
  }
  protoOf(ContainerComponent).b5c = function (_set____db54di) {
    this.i5n_1 = _set____db54di;
  };
  protoOf(ContainerComponent).c5c = function () {
    return this.i5n_1;
  };
  protoOf(ContainerComponent).b5j = function (_set____db54di) {
    this.j5n_1 = _set____db54di;
  };
  protoOf(ContainerComponent).f5b = function () {
    return this.j5n_1;
  };
  protoOf(ContainerComponent).o5i = function (_set____db54di) {
    this.components = _set____db54di;
  };
  protoOf(ContainerComponent).p5i = function () {
    return this.components;
  };
  protoOf(ContainerComponent).k5n = function (_set____db54di) {
    this.accentColor = _set____db54di;
  };
  protoOf(ContainerComponent).l5n = function () {
    return this.accentColor;
  };
  protoOf(ContainerComponent).i5m = function (_set____db54di) {
    this.spoiler = _set____db54di;
  };
  protoOf(ContainerComponent).j5m = function () {
    return this.spoiler;
  };
  var LabelComponent$Companion$instance;
  var LabelComponent$$serializer$instance;
  function LabelComponent$$serializer$getInstance() {
    if (LabelComponent$$serializer$instance == null)
      new LabelComponent$$serializer();
    return LabelComponent$$serializer$instance;
  }
  function LabelComponent$Companion() {
  }
  function LabelComponent$$serializer() {
    LabelComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.LabelComponent', this, 5);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('label', true);
    tmp0_serialDesc.oy('description', true);
    tmp0_serialDesc.oy('component', true);
    this.m5n_1 = tmp0_serialDesc;
  }
  protoOf(LabelComponent$$serializer).n5n = function (encoder, value) {
    var tmp0_desc = this.m5n_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.o5n_1 === 18)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.o5n_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.p5n_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.p5n_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.label == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.label);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.description == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.description);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.component == null)) {
      tmp1_output.ys(tmp0_desc, 4, MessageComponentSerializer$getInstance(), value.component);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(LabelComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.n5n(encoder, tmp instanceof LabelComponent ? tmp : THROW_CCE());
  };
  protoOf(LabelComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.m5n_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.fr(tmp0_desc);
    if (tmp9_input.vr()) {
      tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, MessageComponentSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, MessageComponentSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.gr(tmp0_desc);
    return LabelComponent$LabelComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf(LabelComponent$$serializer).do = function () {
    return this.m5n_1;
  };
  protoOf(LabelComponent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(MessageComponentSerializer$getInstance())];
  };
  function LabelComponent$LabelComponent_init_$Init$(seen0, type, id, label, description, component, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, LabelComponent$$serializer$getInstance().m5n_1);
    }
    if (0 === (seen0 & 1))
      $this.o5n_1 = 18;
    else
      $this.o5n_1 = type;
    if (0 === (seen0 & 2))
      $this.p5n_1 = null;
    else
      $this.p5n_1 = id;
    if (0 === (seen0 & 4))
      $this.label = null;
    else
      $this.label = label;
    if (0 === (seen0 & 8))
      $this.description = null;
    else
      $this.description = description;
    if (0 === (seen0 & 16))
      $this.component = null;
    else
      $this.component = component;
    return $this;
  }
  function LabelComponent$LabelComponent_init_$Create$(seen0, type, id, label, description, component, serializationConstructorMarker) {
    return LabelComponent$LabelComponent_init_$Init$(seen0, type, id, label, description, component, serializationConstructorMarker, objectCreate(protoOf(LabelComponent)));
  }
  function LabelComponent() {
    this.o5n_1 = 18;
    this.p5n_1 = null;
    this.label = null;
    this.description = null;
    this.component = null;
  }
  protoOf(LabelComponent).b5c = function (_set____db54di) {
    this.o5n_1 = _set____db54di;
  };
  protoOf(LabelComponent).c5c = function () {
    return this.o5n_1;
  };
  protoOf(LabelComponent).b5j = function (_set____db54di) {
    this.p5n_1 = _set____db54di;
  };
  protoOf(LabelComponent).f5b = function () {
    return this.p5n_1;
  };
  protoOf(LabelComponent).n5j = function (_set____db54di) {
    this.label = _set____db54di;
  };
  protoOf(LabelComponent).o5j = function () {
    return this.label;
  };
  protoOf(LabelComponent).i5b = function (_set____db54di) {
    this.description = _set____db54di;
  };
  protoOf(LabelComponent).j5b = function () {
    return this.description;
  };
  protoOf(LabelComponent).q5n = function (_set____db54di) {
    this.component = _set____db54di;
  };
  protoOf(LabelComponent).r5n = function () {
    return this.component;
  };
  var FileUploadComponent$Companion$instance;
  function FileUploadComponent$Companion$getInstance() {
    FileUploadComponent$static_init();
    return FileUploadComponent$Companion$instance;
  }
  function FileUploadComponent$Companion$FileUploadComponent$Companion$$childSerializers$_anonymous__ljyrza() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var FileUploadComponent$$serializer$instance;
  function FileUploadComponent$$serializer$getInstance() {
    if (FileUploadComponent$$serializer$instance == null)
      new FileUploadComponent$$serializer();
    return FileUploadComponent$$serializer$instance;
  }
  var FileUploadComponent$static_init_state;
  function FileUploadComponent$static_init() {
    var state = FileUploadComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(FileUploadComponent);
    }
    FileUploadComponent$static_init_state = 0;
    try {
      if (FileUploadComponent$Companion$instance == null)
        new FileUploadComponent$Companion();
    } catch ($p) {
      var reason = $p;
      FileUploadComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function FileUploadComponent$Companion() {
    FileUploadComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.s5n_1 = [null, null, null, null, null, null, lazy(tmp, FileUploadComponent$Companion$FileUploadComponent$Companion$$childSerializers$_anonymous__ljyrza)];
  }
  function FileUploadComponent$$serializer() {
    FileUploadComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.FileUploadComponent', this, 7);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('minValues', true);
    tmp0_serialDesc.oy('maxValues', true);
    tmp0_serialDesc.oy('required', true);
    tmp0_serialDesc.oy('values', true);
    this.t5n_1 = tmp0_serialDesc;
  }
  protoOf(FileUploadComponent$$serializer).u5n = function (encoder, value) {
    var tmp0_desc = this.t5n_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = FileUploadComponent$Companion$getInstance().s5n_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.v5n_1 === 19)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.v5n_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.w5n_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.w5n_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.minValues == null)) {
      tmp1_output.ys(tmp0_desc, 3, IntSerializer$getInstance(), value.minValues);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.maxValues == null)) {
      tmp1_output.ys(tmp0_desc, 4, IntSerializer$getInstance(), value.maxValues);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.required == null)) {
      tmp1_output.ys(tmp0_desc, 5, BooleanSerializer$getInstance(), value.required);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !contentDeepEquals(value.values, null)) {
      tmp1_output.ys(tmp0_desc, 6, tmp2_cached[6].n1(), value.values);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(FileUploadComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.u5n(encoder, tmp instanceof FileUploadComponent ? tmp : THROW_CCE());
  };
  protoOf(FileUploadComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.t5n_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_input = decoder.fr(tmp0_desc);
    var tmp12_cached = FileUploadComponent$Companion$getInstance().s5n_1;
    if (tmp11_input.vr()) {
      tmp4_local0 = tmp11_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp11_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp11_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp11_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp11_input.tr(tmp0_desc, 4, IntSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp11_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp11_input.tr(tmp0_desc, 6, tmp12_cached[6].n1(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp11_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp11_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp11_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp11_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp11_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp11_input.tr(tmp0_desc, 4, IntSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp11_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp11_input.tr(tmp0_desc, 6, tmp12_cached[6].n1(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp11_input.gr(tmp0_desc);
    return FileUploadComponent$FileUploadComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, null);
  };
  protoOf(FileUploadComponent$$serializer).do = function () {
    return this.t5n_1;
  };
  protoOf(FileUploadComponent$$serializer).dz = function () {
    var tmp0_cached = FileUploadComponent$Companion$getInstance().s5n_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(tmp0_cached[6].n1())];
  };
  function FileUploadComponent$FileUploadComponent_init_$Init$(seen0, type, id, customId, minValues, maxValues, required, values, serializationConstructorMarker, $this) {
    FileUploadComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, FileUploadComponent$$serializer$getInstance().t5n_1);
    }
    if (0 === (seen0 & 1))
      $this.v5n_1 = 19;
    else
      $this.v5n_1 = type;
    if (0 === (seen0 & 2))
      $this.w5n_1 = null;
    else
      $this.w5n_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.minValues = null;
    else
      $this.minValues = minValues;
    if (0 === (seen0 & 16))
      $this.maxValues = null;
    else
      $this.maxValues = maxValues;
    if (0 === (seen0 & 32))
      $this.required = null;
    else
      $this.required = required;
    if (0 === (seen0 & 64))
      $this.values = null;
    else
      $this.values = values;
    return $this;
  }
  function FileUploadComponent$FileUploadComponent_init_$Create$(seen0, type, id, customId, minValues, maxValues, required, values, serializationConstructorMarker) {
    return FileUploadComponent$FileUploadComponent_init_$Init$(seen0, type, id, customId, minValues, maxValues, required, values, serializationConstructorMarker, objectCreate(protoOf(FileUploadComponent)));
  }
  function FileUploadComponent() {
    FileUploadComponent$Companion$getInstance();
    FileUploadComponent$static_init();
    this.v5n_1 = 19;
    this.w5n_1 = null;
    this.customId = null;
    this.minValues = null;
    this.maxValues = null;
    this.required = null;
    this.values = null;
  }
  protoOf(FileUploadComponent).b5c = function (_set____db54di) {
    this.v5n_1 = _set____db54di;
  };
  protoOf(FileUploadComponent).c5c = function () {
    return this.v5n_1;
  };
  protoOf(FileUploadComponent).b5j = function (_set____db54di) {
    this.w5n_1 = _set____db54di;
  };
  protoOf(FileUploadComponent).f5b = function () {
    return this.w5n_1;
  };
  protoOf(FileUploadComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(FileUploadComponent).s5j = function () {
    return this.customId;
  };
  protoOf(FileUploadComponent).e5k = function (_set____db54di) {
    this.minValues = _set____db54di;
  };
  protoOf(FileUploadComponent).f5k = function () {
    return this.minValues;
  };
  protoOf(FileUploadComponent).g5k = function (_set____db54di) {
    this.maxValues = _set____db54di;
  };
  protoOf(FileUploadComponent).h5k = function () {
    return this.maxValues;
  };
  protoOf(FileUploadComponent).i5k = function (_set____db54di) {
    this.required = _set____db54di;
  };
  protoOf(FileUploadComponent).j5k = function () {
    return this.required;
  };
  protoOf(FileUploadComponent).k5k = function (_set____db54di) {
    this.values = _set____db54di;
  };
  protoOf(FileUploadComponent).p2 = function () {
    return this.values;
  };
  var RadioGroupComponent$Companion$instance;
  function RadioGroupComponent$Companion$getInstance() {
    RadioGroupComponent$static_init();
    return RadioGroupComponent$Companion$instance;
  }
  function RadioGroupComponent$Companion$RadioGroupComponent$Companion$$childSerializers$_anonymous__owajkc() {
    return new ReferenceArraySerializer(getKClass(ComponentChoice), ComponentChoice$$serializer$getInstance());
  }
  var RadioGroupComponent$$serializer$instance;
  function RadioGroupComponent$$serializer$getInstance() {
    if (RadioGroupComponent$$serializer$instance == null)
      new RadioGroupComponent$$serializer();
    return RadioGroupComponent$$serializer$instance;
  }
  var RadioGroupComponent$static_init_state;
  function RadioGroupComponent$static_init() {
    var state = RadioGroupComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(RadioGroupComponent);
    }
    RadioGroupComponent$static_init_state = 0;
    try {
      if (RadioGroupComponent$Companion$instance == null)
        new RadioGroupComponent$Companion();
    } catch ($p) {
      var reason = $p;
      RadioGroupComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function RadioGroupComponent$Companion() {
    RadioGroupComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.x5n_1 = [null, null, null, lazy(tmp, RadioGroupComponent$Companion$RadioGroupComponent$Companion$$childSerializers$_anonymous__owajkc), null, null];
  }
  function RadioGroupComponent$$serializer() {
    RadioGroupComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.RadioGroupComponent', this, 6);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('options', true);
    tmp0_serialDesc.oy('required', true);
    tmp0_serialDesc.oy('value', true);
    this.y5n_1 = tmp0_serialDesc;
  }
  protoOf(RadioGroupComponent$$serializer).z5n = function (encoder, value) {
    var tmp0_desc = this.y5n_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = RadioGroupComponent$Companion$getInstance().x5n_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.a5o_1 === 21)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.a5o_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.b5o_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.b5o_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !contentDeepEquals(value.options, null)) {
      tmp1_output.ys(tmp0_desc, 3, tmp2_cached[3].n1(), value.options);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.required == null)) {
      tmp1_output.ys(tmp0_desc, 4, BooleanSerializer$getInstance(), value.required);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.value == null)) {
      tmp1_output.ys(tmp0_desc, 5, StringSerializer$getInstance(), value.value);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(RadioGroupComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.z5n(encoder, tmp instanceof RadioGroupComponent ? tmp : THROW_CCE());
  };
  protoOf(RadioGroupComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.y5n_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_input = decoder.fr(tmp0_desc);
    var tmp11_cached = RadioGroupComponent$Companion$getInstance().x5n_1;
    if (tmp10_input.vr()) {
      tmp4_local0 = tmp10_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp10_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp10_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp10_input.tr(tmp0_desc, 3, tmp11_cached[3].n1(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp10_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp10_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp10_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp10_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp10_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp10_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp10_input.tr(tmp0_desc, 3, tmp11_cached[3].n1(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp10_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp10_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp10_input.gr(tmp0_desc);
    return RadioGroupComponent$RadioGroupComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, null);
  };
  protoOf(RadioGroupComponent$$serializer).do = function () {
    return this.y5n_1;
  };
  protoOf(RadioGroupComponent$$serializer).dz = function () {
    var tmp0_cached = RadioGroupComponent$Companion$getInstance().x5n_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[3].n1()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function RadioGroupComponent$RadioGroupComponent_init_$Init$(seen0, type, id, customId, options, required, value, serializationConstructorMarker, $this) {
    RadioGroupComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, RadioGroupComponent$$serializer$getInstance().y5n_1);
    }
    if (0 === (seen0 & 1))
      $this.a5o_1 = 21;
    else
      $this.a5o_1 = type;
    if (0 === (seen0 & 2))
      $this.b5o_1 = null;
    else
      $this.b5o_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.options = null;
    else
      $this.options = options;
    if (0 === (seen0 & 16))
      $this.required = null;
    else
      $this.required = required;
    if (0 === (seen0 & 32))
      $this.value = null;
    else
      $this.value = value;
    return $this;
  }
  function RadioGroupComponent$RadioGroupComponent_init_$Create$(seen0, type, id, customId, options, required, value, serializationConstructorMarker) {
    return RadioGroupComponent$RadioGroupComponent_init_$Init$(seen0, type, id, customId, options, required, value, serializationConstructorMarker, objectCreate(protoOf(RadioGroupComponent)));
  }
  function RadioGroupComponent() {
    RadioGroupComponent$Companion$getInstance();
    RadioGroupComponent$static_init();
    this.a5o_1 = 21;
    this.b5o_1 = null;
    this.customId = null;
    this.options = null;
    this.required = null;
    this.value = null;
  }
  protoOf(RadioGroupComponent).b5c = function (_set____db54di) {
    this.a5o_1 = _set____db54di;
  };
  protoOf(RadioGroupComponent).c5c = function () {
    return this.a5o_1;
  };
  protoOf(RadioGroupComponent).b5j = function (_set____db54di) {
    this.b5o_1 = _set____db54di;
  };
  protoOf(RadioGroupComponent).f5b = function () {
    return this.b5o_1;
  };
  protoOf(RadioGroupComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(RadioGroupComponent).s5j = function () {
    return this.customId;
  };
  protoOf(RadioGroupComponent).c5o = function (_set____db54di) {
    this.options = _set____db54di;
  };
  protoOf(RadioGroupComponent).d5k = function () {
    return this.options;
  };
  protoOf(RadioGroupComponent).i5k = function (_set____db54di) {
    this.required = _set____db54di;
  };
  protoOf(RadioGroupComponent).j5k = function () {
    return this.required;
  };
  protoOf(RadioGroupComponent).y5e = function (_set____db54di) {
    this.value = _set____db54di;
  };
  protoOf(RadioGroupComponent).n1 = function () {
    return this.value;
  };
  var CheckboxGroupComponent$Companion$instance;
  function CheckboxGroupComponent$Companion$getInstance() {
    CheckboxGroupComponent$static_init();
    return CheckboxGroupComponent$Companion$instance;
  }
  function CheckboxGroupComponent$Companion$CheckboxGroupComponent$Companion$$childSerializers$_anonymous__ct279q() {
    return new ReferenceArraySerializer(getKClass(ComponentChoice), ComponentChoice$$serializer$getInstance());
  }
  function CheckboxGroupComponent$Companion$CheckboxGroupComponent$Companion$$childSerializers$_anonymous__ct279q_0() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var CheckboxGroupComponent$$serializer$instance;
  function CheckboxGroupComponent$$serializer$getInstance() {
    if (CheckboxGroupComponent$$serializer$instance == null)
      new CheckboxGroupComponent$$serializer();
    return CheckboxGroupComponent$$serializer$instance;
  }
  var CheckboxGroupComponent$static_init_state;
  function CheckboxGroupComponent$static_init() {
    var state = CheckboxGroupComponent$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CheckboxGroupComponent);
    }
    CheckboxGroupComponent$static_init_state = 0;
    try {
      if (CheckboxGroupComponent$Companion$instance == null)
        new CheckboxGroupComponent$Companion();
    } catch ($p) {
      var reason = $p;
      CheckboxGroupComponent$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function CheckboxGroupComponent$Companion() {
    CheckboxGroupComponent$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    var tmp_0 = lazy(tmp, CheckboxGroupComponent$Companion$CheckboxGroupComponent$Companion$$childSerializers$_anonymous__ct279q);
    var tmp_1 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.d5o_1 = [null, null, null, tmp_0, null, null, null, lazy(tmp_1, CheckboxGroupComponent$Companion$CheckboxGroupComponent$Companion$$childSerializers$_anonymous__ct279q_0)];
  }
  function CheckboxGroupComponent$$serializer() {
    CheckboxGroupComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.CheckboxGroupComponent', this, 8);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('options', true);
    tmp0_serialDesc.oy('minValues', true);
    tmp0_serialDesc.oy('maxValues', true);
    tmp0_serialDesc.oy('required', true);
    tmp0_serialDesc.oy('values', true);
    this.e5o_1 = tmp0_serialDesc;
  }
  protoOf(CheckboxGroupComponent$$serializer).f5o = function (encoder, value) {
    var tmp0_desc = this.e5o_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = CheckboxGroupComponent$Companion$getInstance().d5o_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.g5o_1 === 22)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.g5o_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.h5o_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.h5o_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !contentDeepEquals(value.options, null)) {
      tmp1_output.ys(tmp0_desc, 3, tmp2_cached[3].n1(), value.options);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.minValues == null)) {
      tmp1_output.ys(tmp0_desc, 4, IntSerializer$getInstance(), value.minValues);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.maxValues == null)) {
      tmp1_output.ys(tmp0_desc, 5, IntSerializer$getInstance(), value.maxValues);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.required == null)) {
      tmp1_output.ys(tmp0_desc, 6, BooleanSerializer$getInstance(), value.required);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !contentDeepEquals(value.values, null)) {
      tmp1_output.ys(tmp0_desc, 7, tmp2_cached[7].n1(), value.values);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(CheckboxGroupComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.f5o(encoder, tmp instanceof CheckboxGroupComponent ? tmp : THROW_CCE());
  };
  protoOf(CheckboxGroupComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.e5o_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_input = decoder.fr(tmp0_desc);
    var tmp13_cached = CheckboxGroupComponent$Companion$getInstance().d5o_1;
    if (tmp12_input.vr()) {
      tmp4_local0 = tmp12_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp12_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp12_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp12_input.tr(tmp0_desc, 3, tmp13_cached[3].n1(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp12_input.tr(tmp0_desc, 4, IntSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp12_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp12_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp12_input.tr(tmp0_desc, 7, tmp13_cached[7].n1(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp12_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp12_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp12_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp12_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp12_input.tr(tmp0_desc, 3, tmp13_cached[3].n1(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp12_input.tr(tmp0_desc, 4, IntSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp12_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp12_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp12_input.tr(tmp0_desc, 7, tmp13_cached[7].n1(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp12_input.gr(tmp0_desc);
    return CheckboxGroupComponent$CheckboxGroupComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, null);
  };
  protoOf(CheckboxGroupComponent$$serializer).do = function () {
    return this.e5o_1;
  };
  protoOf(CheckboxGroupComponent$$serializer).dz = function () {
    var tmp0_cached = CheckboxGroupComponent$Companion$getInstance().d5o_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(tmp0_cached[3].n1()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(tmp0_cached[7].n1())];
  };
  function CheckboxGroupComponent$CheckboxGroupComponent_init_$Init$(seen0, type, id, customId, options, minValues, maxValues, required, values, serializationConstructorMarker, $this) {
    CheckboxGroupComponent$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, CheckboxGroupComponent$$serializer$getInstance().e5o_1);
    }
    if (0 === (seen0 & 1))
      $this.g5o_1 = 22;
    else
      $this.g5o_1 = type;
    if (0 === (seen0 & 2))
      $this.h5o_1 = null;
    else
      $this.h5o_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.options = null;
    else
      $this.options = options;
    if (0 === (seen0 & 16))
      $this.minValues = null;
    else
      $this.minValues = minValues;
    if (0 === (seen0 & 32))
      $this.maxValues = null;
    else
      $this.maxValues = maxValues;
    if (0 === (seen0 & 64))
      $this.required = null;
    else
      $this.required = required;
    if (0 === (seen0 & 128))
      $this.values = null;
    else
      $this.values = values;
    return $this;
  }
  function CheckboxGroupComponent$CheckboxGroupComponent_init_$Create$(seen0, type, id, customId, options, minValues, maxValues, required, values, serializationConstructorMarker) {
    return CheckboxGroupComponent$CheckboxGroupComponent_init_$Init$(seen0, type, id, customId, options, minValues, maxValues, required, values, serializationConstructorMarker, objectCreate(protoOf(CheckboxGroupComponent)));
  }
  function CheckboxGroupComponent() {
    CheckboxGroupComponent$Companion$getInstance();
    CheckboxGroupComponent$static_init();
    this.g5o_1 = 22;
    this.h5o_1 = null;
    this.customId = null;
    this.options = null;
    this.minValues = null;
    this.maxValues = null;
    this.required = null;
    this.values = null;
  }
  protoOf(CheckboxGroupComponent).b5c = function (_set____db54di) {
    this.g5o_1 = _set____db54di;
  };
  protoOf(CheckboxGroupComponent).c5c = function () {
    return this.g5o_1;
  };
  protoOf(CheckboxGroupComponent).b5j = function (_set____db54di) {
    this.h5o_1 = _set____db54di;
  };
  protoOf(CheckboxGroupComponent).f5b = function () {
    return this.h5o_1;
  };
  protoOf(CheckboxGroupComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(CheckboxGroupComponent).s5j = function () {
    return this.customId;
  };
  protoOf(CheckboxGroupComponent).c5o = function (_set____db54di) {
    this.options = _set____db54di;
  };
  protoOf(CheckboxGroupComponent).d5k = function () {
    return this.options;
  };
  protoOf(CheckboxGroupComponent).e5k = function (_set____db54di) {
    this.minValues = _set____db54di;
  };
  protoOf(CheckboxGroupComponent).f5k = function () {
    return this.minValues;
  };
  protoOf(CheckboxGroupComponent).g5k = function (_set____db54di) {
    this.maxValues = _set____db54di;
  };
  protoOf(CheckboxGroupComponent).h5k = function () {
    return this.maxValues;
  };
  protoOf(CheckboxGroupComponent).i5k = function (_set____db54di) {
    this.required = _set____db54di;
  };
  protoOf(CheckboxGroupComponent).j5k = function () {
    return this.required;
  };
  protoOf(CheckboxGroupComponent).k5k = function (_set____db54di) {
    this.values = _set____db54di;
  };
  protoOf(CheckboxGroupComponent).p2 = function () {
    return this.values;
  };
  var CheckboxComponent$Companion$instance;
  var CheckboxComponent$$serializer$instance;
  function CheckboxComponent$$serializer$getInstance() {
    if (CheckboxComponent$$serializer$instance == null)
      new CheckboxComponent$$serializer();
    return CheckboxComponent$$serializer$instance;
  }
  function CheckboxComponent$Companion() {
  }
  function CheckboxComponent$$serializer() {
    CheckboxComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.CheckboxComponent', this, 5);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('customId', true);
    tmp0_serialDesc.oy('default', true);
    tmp0_serialDesc.oy('value', true);
    this.i5o_1 = tmp0_serialDesc;
  }
  protoOf(CheckboxComponent$$serializer).j5o = function (encoder, value) {
    var tmp0_desc = this.i5o_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.k5o_1 === 23)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.k5o_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.l5o_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.l5o_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.customId == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.customId);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.default == null)) {
      tmp1_output.ys(tmp0_desc, 3, BooleanSerializer$getInstance(), value.default);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.value == null)) {
      tmp1_output.ys(tmp0_desc, 4, BooleanSerializer$getInstance(), value.value);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(CheckboxComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.j5o(encoder, tmp instanceof CheckboxComponent ? tmp : THROW_CCE());
  };
  protoOf(CheckboxComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.i5o_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.fr(tmp0_desc);
    if (tmp9_input.vr()) {
      tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.gr(tmp0_desc);
    return CheckboxComponent$CheckboxComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf(CheckboxComponent$$serializer).do = function () {
    return this.i5o_1;
  };
  protoOf(CheckboxComponent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function CheckboxComponent$CheckboxComponent_init_$Init$(seen0, type, id, customId, default_0, value, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, CheckboxComponent$$serializer$getInstance().i5o_1);
    }
    if (0 === (seen0 & 1))
      $this.k5o_1 = 23;
    else
      $this.k5o_1 = type;
    if (0 === (seen0 & 2))
      $this.l5o_1 = null;
    else
      $this.l5o_1 = id;
    if (0 === (seen0 & 4))
      $this.customId = null;
    else
      $this.customId = customId;
    if (0 === (seen0 & 8))
      $this.default = null;
    else
      $this.default = default_0;
    if (0 === (seen0 & 16))
      $this.value = null;
    else
      $this.value = value;
    return $this;
  }
  function CheckboxComponent$CheckboxComponent_init_$Create$(seen0, type, id, customId, default_0, value, serializationConstructorMarker) {
    return CheckboxComponent$CheckboxComponent_init_$Init$(seen0, type, id, customId, default_0, value, serializationConstructorMarker, objectCreate(protoOf(CheckboxComponent)));
  }
  function CheckboxComponent() {
    this.k5o_1 = 23;
    this.l5o_1 = null;
    this.customId = null;
    this.default = null;
    this.value = null;
  }
  protoOf(CheckboxComponent).b5c = function (_set____db54di) {
    this.k5o_1 = _set____db54di;
  };
  protoOf(CheckboxComponent).c5c = function () {
    return this.k5o_1;
  };
  protoOf(CheckboxComponent).b5j = function (_set____db54di) {
    this.l5o_1 = _set____db54di;
  };
  protoOf(CheckboxComponent).f5b = function () {
    return this.l5o_1;
  };
  protoOf(CheckboxComponent).r5j = function (_set____db54di) {
    this.customId = _set____db54di;
  };
  protoOf(CheckboxComponent).s5j = function () {
    return this.customId;
  };
  protoOf(CheckboxComponent).m5o = function (_set____db54di) {
    this.default = _set____db54di;
  };
  protoOf(CheckboxComponent).n5o = function () {
    return this.default;
  };
  protoOf(CheckboxComponent).o5o = function (_set____db54di) {
    this.value = _set____db54di;
  };
  protoOf(CheckboxComponent).n1 = function () {
    return this.value;
  };
  var UnknownMessageComponent$Companion$instance;
  var UnknownMessageComponent$$serializer$instance;
  function UnknownMessageComponent$$serializer$getInstance() {
    if (UnknownMessageComponent$$serializer$instance == null)
      new UnknownMessageComponent$$serializer();
    return UnknownMessageComponent$$serializer$instance;
  }
  function UnknownMessageComponent$Companion() {
  }
  function UnknownMessageComponent$$serializer() {
    UnknownMessageComponent$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.UnknownMessageComponent', this, 3);
    tmp0_serialDesc.oy('type', true);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('rawJson', true);
    this.p5o_1 = tmp0_serialDesc;
  }
  protoOf(UnknownMessageComponent$$serializer).q5o = function (encoder, value) {
    var tmp0_desc = this.p5o_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.r5o_1 == null)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.r5o_1);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.s5o_1 == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.s5o_1);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.rawJson == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.rawJson);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(UnknownMessageComponent$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.q5o(encoder, tmp instanceof UnknownMessageComponent ? tmp : THROW_CCE());
  };
  protoOf(UnknownMessageComponent$$serializer).fo = function (decoder) {
    var tmp0_desc = this.p5o_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return UnknownMessageComponent$UnknownMessageComponent_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(UnknownMessageComponent$$serializer).do = function () {
    return this.p5o_1;
  };
  protoOf(UnknownMessageComponent$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function UnknownMessageComponent$UnknownMessageComponent_init_$Init$(seen0, type, id, rawJson, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, UnknownMessageComponent$$serializer$getInstance().p5o_1);
    }
    if (0 === (seen0 & 1))
      $this.r5o_1 = null;
    else
      $this.r5o_1 = type;
    if (0 === (seen0 & 2))
      $this.s5o_1 = null;
    else
      $this.s5o_1 = id;
    if (0 === (seen0 & 4))
      $this.rawJson = null;
    else
      $this.rawJson = rawJson;
    return $this;
  }
  function UnknownMessageComponent$UnknownMessageComponent_init_$Create$(seen0, type, id, rawJson, serializationConstructorMarker) {
    return UnknownMessageComponent$UnknownMessageComponent_init_$Init$(seen0, type, id, rawJson, serializationConstructorMarker, objectCreate(protoOf(UnknownMessageComponent)));
  }
  function UnknownMessageComponent() {
    this.r5o_1 = null;
    this.s5o_1 = null;
    this.rawJson = null;
  }
  protoOf(UnknownMessageComponent).b5c = function (_set____db54di) {
    this.r5o_1 = _set____db54di;
  };
  protoOf(UnknownMessageComponent).c5c = function () {
    return this.r5o_1;
  };
  protoOf(UnknownMessageComponent).b5j = function (_set____db54di) {
    this.s5o_1 = _set____db54di;
  };
  protoOf(UnknownMessageComponent).f5b = function () {
    return this.s5o_1;
  };
  protoOf(UnknownMessageComponent).t5o = function (_set____db54di) {
    this.rawJson = _set____db54di;
  };
  protoOf(UnknownMessageComponent).u5o = function () {
    return this.rawJson;
  };
  var SelectOption$Companion$instance;
  var SelectOption$$serializer$instance;
  function SelectOption$$serializer$getInstance() {
    if (SelectOption$$serializer$instance == null)
      new SelectOption$$serializer();
    return SelectOption$$serializer$instance;
  }
  function SelectOption$Companion() {
  }
  function SelectOption$$serializer() {
    SelectOption$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.SelectOption', this, 5);
    tmp0_serialDesc.oy('label', true);
    tmp0_serialDesc.oy('value', true);
    tmp0_serialDesc.oy('description', true);
    tmp0_serialDesc.oy('emoji', true);
    tmp0_serialDesc.oy('default', true);
    this.v5o_1 = tmp0_serialDesc;
  }
  protoOf(SelectOption$$serializer).w5o = function (encoder, value) {
    var tmp0_desc = this.v5o_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.label == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.label);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.value == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.value);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.description == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.description);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.emoji == null)) {
      tmp1_output.ys(tmp0_desc, 3, Emoji$$serializer$getInstance(), value.emoji);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.default == null)) {
      tmp1_output.ys(tmp0_desc, 4, BooleanSerializer$getInstance(), value.default);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(SelectOption$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.w5o(encoder, tmp instanceof SelectOption ? tmp : THROW_CCE());
  };
  protoOf(SelectOption$$serializer).fo = function (decoder) {
    var tmp0_desc = this.v5o_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_input = decoder.fr(tmp0_desc);
    if (tmp9_input.vr()) {
      tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, Emoji$$serializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp9_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp9_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp9_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp9_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp9_input.tr(tmp0_desc, 3, Emoji$$serializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp9_input.tr(tmp0_desc, 4, BooleanSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp9_input.gr(tmp0_desc);
    return SelectOption$SelectOption_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, null);
  };
  protoOf(SelectOption$$serializer).do = function () {
    return this.v5o_1;
  };
  protoOf(SelectOption$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(Emoji$$serializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function SelectOption$SelectOption_init_$Init$(seen0, label, value, description, emoji, default_0, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, SelectOption$$serializer$getInstance().v5o_1);
    }
    if (0 === (seen0 & 1))
      $this.label = null;
    else
      $this.label = label;
    if (0 === (seen0 & 2))
      $this.value = null;
    else
      $this.value = value;
    if (0 === (seen0 & 4))
      $this.description = null;
    else
      $this.description = description;
    if (0 === (seen0 & 8))
      $this.emoji = null;
    else
      $this.emoji = emoji;
    if (0 === (seen0 & 16))
      $this.default = null;
    else
      $this.default = default_0;
    return $this;
  }
  function SelectOption$SelectOption_init_$Create$(seen0, label, value, description, emoji, default_0, serializationConstructorMarker) {
    return SelectOption$SelectOption_init_$Init$(seen0, label, value, description, emoji, default_0, serializationConstructorMarker, objectCreate(protoOf(SelectOption)));
  }
  function SelectOption() {
    this.label = null;
    this.value = null;
    this.description = null;
    this.emoji = null;
    this.default = null;
  }
  protoOf(SelectOption).n5j = function (_set____db54di) {
    this.label = _set____db54di;
  };
  protoOf(SelectOption).o5j = function () {
    return this.label;
  };
  protoOf(SelectOption).y5e = function (_set____db54di) {
    this.value = _set____db54di;
  };
  protoOf(SelectOption).n1 = function () {
    return this.value;
  };
  protoOf(SelectOption).i5b = function (_set____db54di) {
    this.description = _set____db54di;
  };
  protoOf(SelectOption).j5b = function () {
    return this.description;
  };
  protoOf(SelectOption).p5j = function (_set____db54di) {
    this.emoji = _set____db54di;
  };
  protoOf(SelectOption).q5j = function () {
    return this.emoji;
  };
  protoOf(SelectOption).m5o = function (_set____db54di) {
    this.default = _set____db54di;
  };
  protoOf(SelectOption).n5o = function () {
    return this.default;
  };
  var SelectDefaultValue$Companion$instance;
  var SelectDefaultValue$$serializer$instance;
  function SelectDefaultValue$$serializer$getInstance() {
    if (SelectDefaultValue$$serializer$instance == null)
      new SelectDefaultValue$$serializer();
    return SelectDefaultValue$$serializer$instance;
  }
  function SelectDefaultValue$Companion() {
  }
  function SelectDefaultValue$$serializer() {
    SelectDefaultValue$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.SelectDefaultValue', this, 2);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('type', true);
    this.x5o_1 = tmp0_serialDesc;
  }
  protoOf(SelectDefaultValue$$serializer).y5o = function (encoder, value) {
    var tmp0_desc = this.x5o_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.type == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.type);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(SelectDefaultValue$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.y5o(encoder, tmp instanceof SelectDefaultValue ? tmp : THROW_CCE());
  };
  protoOf(SelectDefaultValue$$serializer).fo = function (decoder) {
    var tmp0_desc = this.x5o_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.fr(tmp0_desc);
    if (tmp6_input.vr()) {
      tmp4_local0 = tmp6_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.gr(tmp0_desc);
    return SelectDefaultValue$SelectDefaultValue_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf(SelectDefaultValue$$serializer).do = function () {
    return this.x5o_1;
  };
  protoOf(SelectDefaultValue$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function SelectDefaultValue$SelectDefaultValue_init_$Init$(seen0, id, type, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, SelectDefaultValue$$serializer$getInstance().x5o_1);
    }
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.type = null;
    else
      $this.type = type;
    return $this;
  }
  function SelectDefaultValue$SelectDefaultValue_init_$Create$(seen0, id, type, serializationConstructorMarker) {
    return SelectDefaultValue$SelectDefaultValue_init_$Init$(seen0, id, type, serializationConstructorMarker, objectCreate(protoOf(SelectDefaultValue)));
  }
  function SelectDefaultValue() {
    this.id = null;
    this.type = null;
  }
  protoOf(SelectDefaultValue).e5b = function (_set____db54di) {
    this.id = _set____db54di;
  };
  protoOf(SelectDefaultValue).f5b = function () {
    return this.id;
  };
  protoOf(SelectDefaultValue).j5d = function (_set____db54di) {
    this.type = _set____db54di;
  };
  protoOf(SelectDefaultValue).c5c = function () {
    return this.type;
  };
  var ComponentChoice$Companion$instance;
  var ComponentChoice$$serializer$instance;
  function ComponentChoice$$serializer$getInstance() {
    if (ComponentChoice$$serializer$instance == null)
      new ComponentChoice$$serializer();
    return ComponentChoice$$serializer$instance;
  }
  function ComponentChoice$Companion() {
  }
  function ComponentChoice$$serializer() {
    ComponentChoice$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.ComponentChoice', this, 4);
    tmp0_serialDesc.oy('value', true);
    tmp0_serialDesc.oy('label', true);
    tmp0_serialDesc.oy('description', true);
    tmp0_serialDesc.oy('default', true);
    this.z5o_1 = tmp0_serialDesc;
  }
  protoOf(ComponentChoice$$serializer).a5p = function (encoder, value) {
    var tmp0_desc = this.z5o_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.value == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.value);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.label == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.label);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.description == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.description);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.default == null)) {
      tmp1_output.ys(tmp0_desc, 3, BooleanSerializer$getInstance(), value.default);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ComponentChoice$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.a5p(encoder, tmp instanceof ComponentChoice ? tmp : THROW_CCE());
  };
  protoOf(ComponentChoice$$serializer).fo = function (decoder) {
    var tmp0_desc = this.z5o_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.fr(tmp0_desc);
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return ComponentChoice$ComponentChoice_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(ComponentChoice$$serializer).do = function () {
    return this.z5o_1;
  };
  protoOf(ComponentChoice$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function ComponentChoice$ComponentChoice_init_$Init$(seen0, value, label, description, default_0, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, ComponentChoice$$serializer$getInstance().z5o_1);
    }
    if (0 === (seen0 & 1))
      $this.value = null;
    else
      $this.value = value;
    if (0 === (seen0 & 2))
      $this.label = null;
    else
      $this.label = label;
    if (0 === (seen0 & 4))
      $this.description = null;
    else
      $this.description = description;
    if (0 === (seen0 & 8))
      $this.default = null;
    else
      $this.default = default_0;
    return $this;
  }
  function ComponentChoice$ComponentChoice_init_$Create$(seen0, value, label, description, default_0, serializationConstructorMarker) {
    return ComponentChoice$ComponentChoice_init_$Init$(seen0, value, label, description, default_0, serializationConstructorMarker, objectCreate(protoOf(ComponentChoice)));
  }
  function ComponentChoice() {
    this.value = null;
    this.label = null;
    this.description = null;
    this.default = null;
  }
  protoOf(ComponentChoice).y5e = function (_set____db54di) {
    this.value = _set____db54di;
  };
  protoOf(ComponentChoice).n1 = function () {
    return this.value;
  };
  protoOf(ComponentChoice).n5j = function (_set____db54di) {
    this.label = _set____db54di;
  };
  protoOf(ComponentChoice).o5j = function () {
    return this.label;
  };
  protoOf(ComponentChoice).i5b = function (_set____db54di) {
    this.description = _set____db54di;
  };
  protoOf(ComponentChoice).j5b = function () {
    return this.description;
  };
  protoOf(ComponentChoice).m5o = function (_set____db54di) {
    this.default = _set____db54di;
  };
  protoOf(ComponentChoice).n5o = function () {
    return this.default;
  };
  var MediaGalleryItem$Companion$instance;
  var MediaGalleryItem$$serializer$instance;
  function MediaGalleryItem$$serializer$getInstance() {
    if (MediaGalleryItem$$serializer$instance == null)
      new MediaGalleryItem$$serializer();
    return MediaGalleryItem$$serializer$instance;
  }
  function MediaGalleryItem$Companion() {
  }
  function MediaGalleryItem$$serializer() {
    MediaGalleryItem$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.MediaGalleryItem', this, 3);
    tmp0_serialDesc.oy('media', true);
    tmp0_serialDesc.oy('description', true);
    tmp0_serialDesc.oy('spoiler', true);
    this.b5p_1 = tmp0_serialDesc;
  }
  protoOf(MediaGalleryItem$$serializer).c5p = function (encoder, value) {
    var tmp0_desc = this.b5p_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.media == null)) {
      tmp1_output.ys(tmp0_desc, 0, UnfurledMediaItem$$serializer$getInstance(), value.media);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.description == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.description);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.spoiler == null)) {
      tmp1_output.ys(tmp0_desc, 2, BooleanSerializer$getInstance(), value.spoiler);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(MediaGalleryItem$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.c5p(encoder, tmp instanceof MediaGalleryItem ? tmp : THROW_CCE());
  };
  protoOf(MediaGalleryItem$$serializer).fo = function (decoder) {
    var tmp0_desc = this.b5p_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, UnfurledMediaItem$$serializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.tr(tmp0_desc, 0, UnfurledMediaItem$$serializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return MediaGalleryItem$MediaGalleryItem_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(MediaGalleryItem$$serializer).do = function () {
    return this.b5p_1;
  };
  protoOf(MediaGalleryItem$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(UnfurledMediaItem$$serializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function MediaGalleryItem$MediaGalleryItem_init_$Init$(seen0, media, description, spoiler, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, MediaGalleryItem$$serializer$getInstance().b5p_1);
    }
    if (0 === (seen0 & 1))
      $this.media = null;
    else
      $this.media = media;
    if (0 === (seen0 & 2))
      $this.description = null;
    else
      $this.description = description;
    if (0 === (seen0 & 4))
      $this.spoiler = null;
    else
      $this.spoiler = spoiler;
    return $this;
  }
  function MediaGalleryItem$MediaGalleryItem_init_$Create$(seen0, media, description, spoiler, serializationConstructorMarker) {
    return MediaGalleryItem$MediaGalleryItem_init_$Init$(seen0, media, description, spoiler, serializationConstructorMarker, objectCreate(protoOf(MediaGalleryItem)));
  }
  function MediaGalleryItem() {
    this.media = null;
    this.description = null;
    this.spoiler = null;
  }
  protoOf(MediaGalleryItem).g5m = function (_set____db54di) {
    this.media = _set____db54di;
  };
  protoOf(MediaGalleryItem).h5m = function () {
    return this.media;
  };
  protoOf(MediaGalleryItem).i5b = function (_set____db54di) {
    this.description = _set____db54di;
  };
  protoOf(MediaGalleryItem).j5b = function () {
    return this.description;
  };
  protoOf(MediaGalleryItem).i5m = function (_set____db54di) {
    this.spoiler = _set____db54di;
  };
  protoOf(MediaGalleryItem).j5m = function () {
    return this.spoiler;
  };
  var UnfurledMediaItem$Companion$instance;
  var UnfurledMediaItem$$serializer$instance;
  function UnfurledMediaItem$$serializer$getInstance() {
    if (UnfurledMediaItem$$serializer$instance == null)
      new UnfurledMediaItem$$serializer();
    return UnfurledMediaItem$$serializer$instance;
  }
  function UnfurledMediaItem$Companion() {
  }
  function UnfurledMediaItem$$serializer() {
    UnfurledMediaItem$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.UnfurledMediaItem', this, 9);
    tmp0_serialDesc.oy('url', true);
    tmp0_serialDesc.oy('proxyUrl', true);
    tmp0_serialDesc.oy('height', true);
    tmp0_serialDesc.oy('width', true);
    tmp0_serialDesc.oy('placeholder', true);
    tmp0_serialDesc.oy('placeholderVersion', true);
    tmp0_serialDesc.oy('contentType', true);
    tmp0_serialDesc.oy('flags', true);
    tmp0_serialDesc.oy('attachmentId', true);
    this.d5p_1 = tmp0_serialDesc;
  }
  protoOf(UnfurledMediaItem$$serializer).e5p = function (encoder, value) {
    var tmp0_desc = this.d5p_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.url == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.url);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.proxyUrl == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.proxyUrl);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.height == null)) {
      tmp1_output.ys(tmp0_desc, 2, IntSerializer$getInstance(), value.height);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.width == null)) {
      tmp1_output.ys(tmp0_desc, 3, IntSerializer$getInstance(), value.width);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.placeholder == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.placeholder);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.placeholderVersion == null)) {
      tmp1_output.ys(tmp0_desc, 5, IntSerializer$getInstance(), value.placeholderVersion);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.contentType == null)) {
      tmp1_output.ys(tmp0_desc, 6, StringSerializer$getInstance(), value.contentType);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.flags == null)) {
      tmp1_output.ys(tmp0_desc, 7, IntSerializer$getInstance(), value.flags);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.attachmentId == null)) {
      tmp1_output.ys(tmp0_desc, 8, StringSerializer$getInstance(), value.attachmentId);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(UnfurledMediaItem$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.e5p(encoder, tmp instanceof UnfurledMediaItem ? tmp : THROW_CCE());
  };
  protoOf(UnfurledMediaItem$$serializer).fo = function (decoder) {
    var tmp0_desc = this.d5p_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_input = decoder.fr(tmp0_desc);
    if (tmp13_input.vr()) {
      tmp4_local0 = tmp13_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp13_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp13_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp13_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp13_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp13_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp13_input.tr(tmp0_desc, 6, StringSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp13_input.tr(tmp0_desc, 7, IntSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp13_input.tr(tmp0_desc, 8, StringSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp13_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp13_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp13_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp13_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp13_input.tr(tmp0_desc, 3, IntSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp13_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp13_input.tr(tmp0_desc, 5, IntSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp13_input.tr(tmp0_desc, 6, StringSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp13_input.tr(tmp0_desc, 7, IntSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp13_input.tr(tmp0_desc, 8, StringSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp13_input.gr(tmp0_desc);
    return UnfurledMediaItem$UnfurledMediaItem_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, null);
  };
  protoOf(UnfurledMediaItem$$serializer).do = function () {
    return this.d5p_1;
  };
  protoOf(UnfurledMediaItem$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function UnfurledMediaItem$UnfurledMediaItem_init_$Init$(seen0, url, proxyUrl, height, width, placeholder, placeholderVersion, contentType, flags, attachmentId, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, UnfurledMediaItem$$serializer$getInstance().d5p_1);
    }
    if (0 === (seen0 & 1))
      $this.url = null;
    else
      $this.url = url;
    if (0 === (seen0 & 2))
      $this.proxyUrl = null;
    else
      $this.proxyUrl = proxyUrl;
    if (0 === (seen0 & 4))
      $this.height = null;
    else
      $this.height = height;
    if (0 === (seen0 & 8))
      $this.width = null;
    else
      $this.width = width;
    if (0 === (seen0 & 16))
      $this.placeholder = null;
    else
      $this.placeholder = placeholder;
    if (0 === (seen0 & 32))
      $this.placeholderVersion = null;
    else
      $this.placeholderVersion = placeholderVersion;
    if (0 === (seen0 & 64))
      $this.contentType = null;
    else
      $this.contentType = contentType;
    if (0 === (seen0 & 128))
      $this.flags = null;
    else
      $this.flags = flags;
    if (0 === (seen0 & 256))
      $this.attachmentId = null;
    else
      $this.attachmentId = attachmentId;
    return $this;
  }
  function UnfurledMediaItem$UnfurledMediaItem_init_$Create$(seen0, url, proxyUrl, height, width, placeholder, placeholderVersion, contentType, flags, attachmentId, serializationConstructorMarker) {
    return UnfurledMediaItem$UnfurledMediaItem_init_$Init$(seen0, url, proxyUrl, height, width, placeholder, placeholderVersion, contentType, flags, attachmentId, serializationConstructorMarker, objectCreate(protoOf(UnfurledMediaItem)));
  }
  function UnfurledMediaItem() {
    this.url = null;
    this.proxyUrl = null;
    this.height = null;
    this.width = null;
    this.placeholder = null;
    this.placeholderVersion = null;
    this.contentType = null;
    this.flags = null;
    this.attachmentId = null;
  }
  protoOf(UnfurledMediaItem).b5b = function (_set____db54di) {
    this.url = _set____db54di;
  };
  protoOf(UnfurledMediaItem).p3w = function () {
    return this.url;
  };
  protoOf(UnfurledMediaItem).m5b = function (_set____db54di) {
    this.proxyUrl = _set____db54di;
  };
  protoOf(UnfurledMediaItem).n5b = function () {
    return this.proxyUrl;
  };
  protoOf(UnfurledMediaItem).o5b = function (_set____db54di) {
    this.height = _set____db54di;
  };
  protoOf(UnfurledMediaItem).p5b = function () {
    return this.height;
  };
  protoOf(UnfurledMediaItem).q5b = function (_set____db54di) {
    this.width = _set____db54di;
  };
  protoOf(UnfurledMediaItem).r5b = function () {
    return this.width;
  };
  protoOf(UnfurledMediaItem).o5e = function (_set____db54di) {
    this.placeholder = _set____db54di;
  };
  protoOf(UnfurledMediaItem).p5e = function () {
    return this.placeholder;
  };
  protoOf(UnfurledMediaItem).q5e = function (_set____db54di) {
    this.placeholderVersion = _set____db54di;
  };
  protoOf(UnfurledMediaItem).r5e = function () {
    return this.placeholderVersion;
  };
  protoOf(UnfurledMediaItem).k5b = function (_set____db54di) {
    this.contentType = _set____db54di;
  };
  protoOf(UnfurledMediaItem).x3a = function () {
    return this.contentType;
  };
  protoOf(UnfurledMediaItem).l5h = function (_set____db54di) {
    this.flags = _set____db54di;
  };
  protoOf(UnfurledMediaItem).m5h = function () {
    return this.flags;
  };
  protoOf(UnfurledMediaItem).f5p = function (_set____db54di) {
    this.attachmentId = _set____db54di;
  };
  protoOf(UnfurledMediaItem).g5p = function () {
    return this.attachmentId;
  };
  var MessageComponentSerializer$instance;
  function MessageComponentSerializer$getInstance() {
    if (MessageComponentSerializer$instance == null)
      new MessageComponentSerializer();
    return MessageComponentSerializer$instance;
  }
  function MessageComponentSerializer$unknownComponent($this, jsonObject) {
    // Inline function 'kotlin.also' call
    var this_0 = new UnknownMessageComponent();
    var tmp0_safe_receiver = jsonObject.u1b('type');
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
    this_0.r5o_1 = tmp1_safe_receiver == null ? null : get_intOrNull(tmp1_safe_receiver);
    var tmp2_safe_receiver = jsonObject.u1b('id');
    var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : get_jsonPrimitive(tmp2_safe_receiver);
    this_0.s5o_1 = tmp3_safe_receiver == null ? null : get_intOrNull(tmp3_safe_receiver);
    this_0.rawJson = jsonObject.toString();
    return this_0;
  }
  function MessageComponentSerializer$unknownJson($this, jsonEncoder, component) {
    var tmp0_safe_receiver = component.rawJson;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.runCatching' call
      MessageComponentSerializer$getInstance();
      var tmp_0;
      try {
        // Inline function 'kotlin.Result$Companion.success' call
        var value = get_jsonObject(jsonEncoder.l1b().g19(tmp0_safe_receiver));
        tmp_0 = Result$__init__impl__6qmjmw(value);
      } catch ($p) {
        var tmp_1;
        if ($p instanceof Error) {
          var e = $p;
          // Inline function 'kotlin.Result$Companion.failure' call
          tmp_1 = Result$__init__impl__6qmjmw(createFailure(e));
        } else {
          throw $p;
        }
        tmp_0 = tmp_1;
      }
      // Inline function 'kotlin.Result.getOrNull' call
      var this_0 = tmp_0;
      tmp = Result$__get_isFailure__impl__57ml9p(this_0) ? null : Result$__get_value__impl__988e58(this_0);
    }
    var raw = tmp;
    if (!(raw == null)) {
      return raw;
    }
    // Inline function 'kotlinx.serialization.json.buildJsonObject' call
    var builder = new JsonObjectBuilder();
    var tmp0_safe_receiver_0 = component.r5o_1;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      put(builder, 'type', tmp0_safe_receiver_0);
    }
    var tmp1_safe_receiver = component.s5o_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      put(builder, 'id', tmp1_safe_receiver);
    }
    return builder.r1a();
  }
  function MessageComponentSerializer() {
    MessageComponentSerializer$instance = this;
    this.h5p_1 = buildClassSerialDescriptor('work.socialhub.kdiscord.entity.MessageComponent', []);
  }
  protoOf(MessageComponentSerializer).do = function () {
    return this.h5p_1;
  };
  protoOf(MessageComponentSerializer).fo = function (decoder) {
    var tmp0_elvis_lhs = isInterface(decoder, JsonDecoder) ? decoder : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'MessageComponent can only be decoded from JSON';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var jsonDecoder = tmp;
    var element = jsonDecoder.m1b();
    var jsonObject = get_jsonObject(element);
    var tmp1_safe_receiver = jsonObject.u1b('type');
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : get_jsonPrimitive(tmp1_safe_receiver);
    switch (tmp2_safe_receiver == null ? null : get_intOrNull(tmp2_safe_receiver)) {
      case 1:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_0 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_1 = this_0.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_2 = serializer(this_1, createKType(getKClass(ActionRowComponent), arrayOf([]), false));
        var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
        var tmp_0 = this_0.f19(tmp$ret$2, element);
        break;
      case 2:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_3 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_4 = this_3.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_5 = serializer(this_4, createKType(getKClass(ButtonComponent), arrayOf([]), false));
        var tmp$ret$5 = isInterface(this_5, KSerializer) ? this_5 : THROW_CCE();
        tmp_0 = this_3.f19(tmp$ret$5, element);
        break;
      case 3:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_6 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_7 = this_6.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_8 = serializer(this_7, createKType(getKClass(StringSelectComponent), arrayOf([]), false));
        var tmp$ret$8 = isInterface(this_8, KSerializer) ? this_8 : THROW_CCE();
        tmp_0 = this_6.f19(tmp$ret$8, element);
        break;
      case 4:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_9 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_10 = this_9.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_11 = serializer(this_10, createKType(getKClass(TextInputComponent), arrayOf([]), false));
        var tmp$ret$11 = isInterface(this_11, KSerializer) ? this_11 : THROW_CCE();
        tmp_0 = this_9.f19(tmp$ret$11, element);
        break;
      case 5:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_12 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_13 = this_12.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_14 = serializer(this_13, createKType(getKClass(UserSelectComponent), arrayOf([]), false));
        var tmp$ret$14 = isInterface(this_14, KSerializer) ? this_14 : THROW_CCE();
        tmp_0 = this_12.f19(tmp$ret$14, element);
        break;
      case 6:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_15 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_16 = this_15.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_17 = serializer(this_16, createKType(getKClass(RoleSelectComponent), arrayOf([]), false));
        var tmp$ret$17 = isInterface(this_17, KSerializer) ? this_17 : THROW_CCE();
        tmp_0 = this_15.f19(tmp$ret$17, element);
        break;
      case 7:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_18 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_19 = this_18.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_20 = serializer(this_19, createKType(getKClass(MentionableSelectComponent), arrayOf([]), false));
        var tmp$ret$20 = isInterface(this_20, KSerializer) ? this_20 : THROW_CCE();
        tmp_0 = this_18.f19(tmp$ret$20, element);
        break;
      case 8:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_21 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_22 = this_21.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_23 = serializer(this_22, createKType(getKClass(ChannelSelectComponent), arrayOf([]), false));
        var tmp$ret$23 = isInterface(this_23, KSerializer) ? this_23 : THROW_CCE();
        tmp_0 = this_21.f19(tmp$ret$23, element);
        break;
      case 9:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_24 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_25 = this_24.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_26 = serializer(this_25, createKType(getKClass(SectionComponent), arrayOf([]), false));
        var tmp$ret$26 = isInterface(this_26, KSerializer) ? this_26 : THROW_CCE();
        tmp_0 = this_24.f19(tmp$ret$26, element);
        break;
      case 10:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_27 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_28 = this_27.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_29 = serializer(this_28, createKType(getKClass(TextDisplayComponent), arrayOf([]), false));
        var tmp$ret$29 = isInterface(this_29, KSerializer) ? this_29 : THROW_CCE();
        tmp_0 = this_27.f19(tmp$ret$29, element);
        break;
      case 11:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_30 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_31 = this_30.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_32 = serializer(this_31, createKType(getKClass(ThumbnailComponent), arrayOf([]), false));
        var tmp$ret$32 = isInterface(this_32, KSerializer) ? this_32 : THROW_CCE();
        tmp_0 = this_30.f19(tmp$ret$32, element);
        break;
      case 12:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_33 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_34 = this_33.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_35 = serializer(this_34, createKType(getKClass(MediaGalleryComponent), arrayOf([]), false));
        var tmp$ret$35 = isInterface(this_35, KSerializer) ? this_35 : THROW_CCE();
        tmp_0 = this_33.f19(tmp$ret$35, element);
        break;
      case 13:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_36 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_37 = this_36.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_38 = serializer(this_37, createKType(getKClass(FileComponent), arrayOf([]), false));
        var tmp$ret$38 = isInterface(this_38, KSerializer) ? this_38 : THROW_CCE();
        tmp_0 = this_36.f19(tmp$ret$38, element);
        break;
      case 14:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_39 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_40 = this_39.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_41 = serializer(this_40, createKType(getKClass(SeparatorComponent), arrayOf([]), false));
        var tmp$ret$41 = isInterface(this_41, KSerializer) ? this_41 : THROW_CCE();
        tmp_0 = this_39.f19(tmp$ret$41, element);
        break;
      case 17:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_42 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_43 = this_42.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_44 = serializer(this_43, createKType(getKClass(ContainerComponent), arrayOf([]), false));
        var tmp$ret$44 = isInterface(this_44, KSerializer) ? this_44 : THROW_CCE();
        tmp_0 = this_42.f19(tmp$ret$44, element);
        break;
      case 18:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_45 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_46 = this_45.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_47 = serializer(this_46, createKType(getKClass(LabelComponent), arrayOf([]), false));
        var tmp$ret$47 = isInterface(this_47, KSerializer) ? this_47 : THROW_CCE();
        tmp_0 = this_45.f19(tmp$ret$47, element);
        break;
      case 19:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_48 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_49 = this_48.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_50 = serializer(this_49, createKType(getKClass(FileUploadComponent), arrayOf([]), false));
        var tmp$ret$50 = isInterface(this_50, KSerializer) ? this_50 : THROW_CCE();
        tmp_0 = this_48.f19(tmp$ret$50, element);
        break;
      case 21:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_51 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_52 = this_51.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_53 = serializer(this_52, createKType(getKClass(RadioGroupComponent), arrayOf([]), false));
        var tmp$ret$53 = isInterface(this_53, KSerializer) ? this_53 : THROW_CCE();
        tmp_0 = this_51.f19(tmp$ret$53, element);
        break;
      case 22:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_54 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_55 = this_54.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_56 = serializer(this_55, createKType(getKClass(CheckboxGroupComponent), arrayOf([]), false));
        var tmp$ret$56 = isInterface(this_56, KSerializer) ? this_56 : THROW_CCE();
        tmp_0 = this_54.f19(tmp$ret$56, element);
        break;
      case 23:
        // Inline function 'kotlinx.serialization.json.decodeFromJsonElement' call

        var this_57 = jsonDecoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call

        var this_58 = this_57.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call

        var this_59 = serializer(this_58, createKType(getKClass(CheckboxComponent), arrayOf([]), false));
        var tmp$ret$59 = isInterface(this_59, KSerializer) ? this_59 : THROW_CCE();
        tmp_0 = this_57.f19(tmp$ret$59, element);
        break;
      default:
        tmp_0 = MessageComponentSerializer$unknownComponent(this, jsonObject);
        break;
    }
    return tmp_0;
  };
  protoOf(MessageComponentSerializer).i5p = function (encoder, value) {
    var tmp0_elvis_lhs = isInterface(encoder, JsonEncoder) ? encoder : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'MessageComponent can only be encoded to JSON';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var jsonEncoder = tmp;
    var tmp_0;
    if (value instanceof ActionRowComponent) {
      // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
      var this_0 = jsonEncoder.l1b();
      // Inline function 'kotlinx.serialization.serializer' call
      var this_1 = this_0.ur();
      // Inline function 'kotlinx.serialization.internal.cast' call
      var this_2 = serializer(this_1, createKType(getKClass(ActionRowComponent), arrayOf([]), false));
      var tmp$ret$2 = isInterface(this_2, KSerializer) ? this_2 : THROW_CCE();
      tmp_0 = this_0.e19(tmp$ret$2, value);
    } else {
      if (value instanceof ButtonComponent) {
        // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
        var this_3 = jsonEncoder.l1b();
        // Inline function 'kotlinx.serialization.serializer' call
        var this_4 = this_3.ur();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var this_5 = serializer(this_4, createKType(getKClass(ButtonComponent), arrayOf([]), false));
        var tmp$ret$5 = isInterface(this_5, KSerializer) ? this_5 : THROW_CCE();
        tmp_0 = this_3.e19(tmp$ret$5, value);
      } else {
        if (value instanceof StringSelectComponent) {
          // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
          var this_6 = jsonEncoder.l1b();
          // Inline function 'kotlinx.serialization.serializer' call
          var this_7 = this_6.ur();
          // Inline function 'kotlinx.serialization.internal.cast' call
          var this_8 = serializer(this_7, createKType(getKClass(StringSelectComponent), arrayOf([]), false));
          var tmp$ret$8 = isInterface(this_8, KSerializer) ? this_8 : THROW_CCE();
          tmp_0 = this_6.e19(tmp$ret$8, value);
        } else {
          if (value instanceof TextInputComponent) {
            // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
            var this_9 = jsonEncoder.l1b();
            // Inline function 'kotlinx.serialization.serializer' call
            var this_10 = this_9.ur();
            // Inline function 'kotlinx.serialization.internal.cast' call
            var this_11 = serializer(this_10, createKType(getKClass(TextInputComponent), arrayOf([]), false));
            var tmp$ret$11 = isInterface(this_11, KSerializer) ? this_11 : THROW_CCE();
            tmp_0 = this_9.e19(tmp$ret$11, value);
          } else {
            if (value instanceof UserSelectComponent) {
              // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
              var this_12 = jsonEncoder.l1b();
              // Inline function 'kotlinx.serialization.serializer' call
              var this_13 = this_12.ur();
              // Inline function 'kotlinx.serialization.internal.cast' call
              var this_14 = serializer(this_13, createKType(getKClass(UserSelectComponent), arrayOf([]), false));
              var tmp$ret$14 = isInterface(this_14, KSerializer) ? this_14 : THROW_CCE();
              tmp_0 = this_12.e19(tmp$ret$14, value);
            } else {
              if (value instanceof RoleSelectComponent) {
                // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                var this_15 = jsonEncoder.l1b();
                // Inline function 'kotlinx.serialization.serializer' call
                var this_16 = this_15.ur();
                // Inline function 'kotlinx.serialization.internal.cast' call
                var this_17 = serializer(this_16, createKType(getKClass(RoleSelectComponent), arrayOf([]), false));
                var tmp$ret$17 = isInterface(this_17, KSerializer) ? this_17 : THROW_CCE();
                tmp_0 = this_15.e19(tmp$ret$17, value);
              } else {
                if (value instanceof MentionableSelectComponent) {
                  // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                  var this_18 = jsonEncoder.l1b();
                  // Inline function 'kotlinx.serialization.serializer' call
                  var this_19 = this_18.ur();
                  // Inline function 'kotlinx.serialization.internal.cast' call
                  var this_20 = serializer(this_19, createKType(getKClass(MentionableSelectComponent), arrayOf([]), false));
                  var tmp$ret$20 = isInterface(this_20, KSerializer) ? this_20 : THROW_CCE();
                  tmp_0 = this_18.e19(tmp$ret$20, value);
                } else {
                  if (value instanceof ChannelSelectComponent) {
                    // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                    var this_21 = jsonEncoder.l1b();
                    // Inline function 'kotlinx.serialization.serializer' call
                    var this_22 = this_21.ur();
                    // Inline function 'kotlinx.serialization.internal.cast' call
                    var this_23 = serializer(this_22, createKType(getKClass(ChannelSelectComponent), arrayOf([]), false));
                    var tmp$ret$23 = isInterface(this_23, KSerializer) ? this_23 : THROW_CCE();
                    tmp_0 = this_21.e19(tmp$ret$23, value);
                  } else {
                    if (value instanceof SectionComponent) {
                      // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                      var this_24 = jsonEncoder.l1b();
                      // Inline function 'kotlinx.serialization.serializer' call
                      var this_25 = this_24.ur();
                      // Inline function 'kotlinx.serialization.internal.cast' call
                      var this_26 = serializer(this_25, createKType(getKClass(SectionComponent), arrayOf([]), false));
                      var tmp$ret$26 = isInterface(this_26, KSerializer) ? this_26 : THROW_CCE();
                      tmp_0 = this_24.e19(tmp$ret$26, value);
                    } else {
                      if (value instanceof TextDisplayComponent) {
                        // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                        var this_27 = jsonEncoder.l1b();
                        // Inline function 'kotlinx.serialization.serializer' call
                        var this_28 = this_27.ur();
                        // Inline function 'kotlinx.serialization.internal.cast' call
                        var this_29 = serializer(this_28, createKType(getKClass(TextDisplayComponent), arrayOf([]), false));
                        var tmp$ret$29 = isInterface(this_29, KSerializer) ? this_29 : THROW_CCE();
                        tmp_0 = this_27.e19(tmp$ret$29, value);
                      } else {
                        if (value instanceof ThumbnailComponent) {
                          // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                          var this_30 = jsonEncoder.l1b();
                          // Inline function 'kotlinx.serialization.serializer' call
                          var this_31 = this_30.ur();
                          // Inline function 'kotlinx.serialization.internal.cast' call
                          var this_32 = serializer(this_31, createKType(getKClass(ThumbnailComponent), arrayOf([]), false));
                          var tmp$ret$32 = isInterface(this_32, KSerializer) ? this_32 : THROW_CCE();
                          tmp_0 = this_30.e19(tmp$ret$32, value);
                        } else {
                          if (value instanceof MediaGalleryComponent) {
                            // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                            var this_33 = jsonEncoder.l1b();
                            // Inline function 'kotlinx.serialization.serializer' call
                            var this_34 = this_33.ur();
                            // Inline function 'kotlinx.serialization.internal.cast' call
                            var this_35 = serializer(this_34, createKType(getKClass(MediaGalleryComponent), arrayOf([]), false));
                            var tmp$ret$35 = isInterface(this_35, KSerializer) ? this_35 : THROW_CCE();
                            tmp_0 = this_33.e19(tmp$ret$35, value);
                          } else {
                            if (value instanceof FileComponent) {
                              // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                              var this_36 = jsonEncoder.l1b();
                              // Inline function 'kotlinx.serialization.serializer' call
                              var this_37 = this_36.ur();
                              // Inline function 'kotlinx.serialization.internal.cast' call
                              var this_38 = serializer(this_37, createKType(getKClass(FileComponent), arrayOf([]), false));
                              var tmp$ret$38 = isInterface(this_38, KSerializer) ? this_38 : THROW_CCE();
                              tmp_0 = this_36.e19(tmp$ret$38, value);
                            } else {
                              if (value instanceof SeparatorComponent) {
                                // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                                var this_39 = jsonEncoder.l1b();
                                // Inline function 'kotlinx.serialization.serializer' call
                                var this_40 = this_39.ur();
                                // Inline function 'kotlinx.serialization.internal.cast' call
                                var this_41 = serializer(this_40, createKType(getKClass(SeparatorComponent), arrayOf([]), false));
                                var tmp$ret$41 = isInterface(this_41, KSerializer) ? this_41 : THROW_CCE();
                                tmp_0 = this_39.e19(tmp$ret$41, value);
                              } else {
                                if (value instanceof ContainerComponent) {
                                  // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                                  var this_42 = jsonEncoder.l1b();
                                  // Inline function 'kotlinx.serialization.serializer' call
                                  var this_43 = this_42.ur();
                                  // Inline function 'kotlinx.serialization.internal.cast' call
                                  var this_44 = serializer(this_43, createKType(getKClass(ContainerComponent), arrayOf([]), false));
                                  var tmp$ret$44 = isInterface(this_44, KSerializer) ? this_44 : THROW_CCE();
                                  tmp_0 = this_42.e19(tmp$ret$44, value);
                                } else {
                                  if (value instanceof LabelComponent) {
                                    // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                                    var this_45 = jsonEncoder.l1b();
                                    // Inline function 'kotlinx.serialization.serializer' call
                                    var this_46 = this_45.ur();
                                    // Inline function 'kotlinx.serialization.internal.cast' call
                                    var this_47 = serializer(this_46, createKType(getKClass(LabelComponent), arrayOf([]), false));
                                    var tmp$ret$47 = isInterface(this_47, KSerializer) ? this_47 : THROW_CCE();
                                    tmp_0 = this_45.e19(tmp$ret$47, value);
                                  } else {
                                    if (value instanceof FileUploadComponent) {
                                      // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                                      var this_48 = jsonEncoder.l1b();
                                      // Inline function 'kotlinx.serialization.serializer' call
                                      var this_49 = this_48.ur();
                                      // Inline function 'kotlinx.serialization.internal.cast' call
                                      var this_50 = serializer(this_49, createKType(getKClass(FileUploadComponent), arrayOf([]), false));
                                      var tmp$ret$50 = isInterface(this_50, KSerializer) ? this_50 : THROW_CCE();
                                      tmp_0 = this_48.e19(tmp$ret$50, value);
                                    } else {
                                      if (value instanceof RadioGroupComponent) {
                                        // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                                        var this_51 = jsonEncoder.l1b();
                                        // Inline function 'kotlinx.serialization.serializer' call
                                        var this_52 = this_51.ur();
                                        // Inline function 'kotlinx.serialization.internal.cast' call
                                        var this_53 = serializer(this_52, createKType(getKClass(RadioGroupComponent), arrayOf([]), false));
                                        var tmp$ret$53 = isInterface(this_53, KSerializer) ? this_53 : THROW_CCE();
                                        tmp_0 = this_51.e19(tmp$ret$53, value);
                                      } else {
                                        if (value instanceof CheckboxGroupComponent) {
                                          // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                                          var this_54 = jsonEncoder.l1b();
                                          // Inline function 'kotlinx.serialization.serializer' call
                                          var this_55 = this_54.ur();
                                          // Inline function 'kotlinx.serialization.internal.cast' call
                                          var this_56 = serializer(this_55, createKType(getKClass(CheckboxGroupComponent), arrayOf([]), false));
                                          var tmp$ret$56 = isInterface(this_56, KSerializer) ? this_56 : THROW_CCE();
                                          tmp_0 = this_54.e19(tmp$ret$56, value);
                                        } else {
                                          if (value instanceof CheckboxComponent) {
                                            // Inline function 'kotlinx.serialization.json.encodeToJsonElement' call
                                            var this_57 = jsonEncoder.l1b();
                                            // Inline function 'kotlinx.serialization.serializer' call
                                            var this_58 = this_57.ur();
                                            // Inline function 'kotlinx.serialization.internal.cast' call
                                            var this_59 = serializer(this_58, createKType(getKClass(CheckboxComponent), arrayOf([]), false));
                                            var tmp$ret$59 = isInterface(this_59, KSerializer) ? this_59 : THROW_CCE();
                                            tmp_0 = this_57.e19(tmp$ret$59, value);
                                          } else {
                                            if (value instanceof UnknownMessageComponent) {
                                              tmp_0 = MessageComponentSerializer$unknownJson(this, jsonEncoder, value);
                                            } else {
                                              // Inline function 'kotlin.error' call
                                              var message_0 = 'Unsupported MessageComponent implementation: ' + toString(getKClassFromExpression(value));
                                              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    var element = tmp_0;
    jsonEncoder.u1c(element);
  };
  protoOf(MessageComponentSerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.i5p(encoder, isInterface(tmp, MessageComponent) ? tmp : THROW_CCE());
  };
  var Reaction$Companion$instance;
  function Reaction$Companion$getInstance() {
    Reaction$static_init();
    return Reaction$Companion$instance;
  }
  function Reaction$Companion$Reaction$Companion$$childSerializers$_anonymous__pjk5iq() {
    return new ReferenceArraySerializer(PrimitiveClasses$getInstance().tb(), StringSerializer$getInstance());
  }
  var Reaction$$serializer$instance;
  function Reaction$$serializer$getInstance() {
    if (Reaction$$serializer$instance == null)
      new Reaction$$serializer();
    return Reaction$$serializer$instance;
  }
  var Reaction$static_init_state;
  function Reaction$static_init() {
    var state = Reaction$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Reaction);
    }
    Reaction$static_init_state = 0;
    try {
      if (Reaction$Companion$instance == null)
        new Reaction$Companion();
    } catch ($p) {
      var reason = $p;
      Reaction$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Reaction$Companion() {
    Reaction$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.j5p_1 = [null, null, null, lazy(tmp, Reaction$Companion$Reaction$Companion$$childSerializers$_anonymous__pjk5iq), null, null, null, null];
  }
  function Reaction$$serializer() {
    Reaction$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.Reaction', this, 8);
    tmp0_serialDesc.oy('count', true);
    tmp0_serialDesc.oy('countDetails', true);
    tmp0_serialDesc.oy('me', true);
    tmp0_serialDesc.oy('burstColors', true);
    tmp0_serialDesc.oy('burstCount', true);
    tmp0_serialDesc.oy('burstMe', true);
    tmp0_serialDesc.oy('meBurst', true);
    tmp0_serialDesc.oy('emoji', true);
    this.k5p_1 = tmp0_serialDesc;
  }
  protoOf(Reaction$$serializer).l5p = function (encoder, value) {
    var tmp0_desc = this.k5p_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = Reaction$Companion$getInstance().j5p_1;
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.count == null)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.count);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.countDetails == null)) {
      tmp1_output.ys(tmp0_desc, 1, ReactionCountDetails$$serializer$getInstance(), value.countDetails);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.me == null)) {
      tmp1_output.ys(tmp0_desc, 2, BooleanSerializer$getInstance(), value.me);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !contentDeepEquals(value.burstColors, null)) {
      tmp1_output.ys(tmp0_desc, 3, tmp2_cached[3].n1(), value.burstColors);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.burstCount == null)) {
      tmp1_output.ys(tmp0_desc, 4, IntSerializer$getInstance(), value.burstCount);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.burstMe == null)) {
      tmp1_output.ys(tmp0_desc, 5, BooleanSerializer$getInstance(), value.burstMe);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.meBurst == null)) {
      tmp1_output.ys(tmp0_desc, 6, BooleanSerializer$getInstance(), value.meBurst);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.emoji == null)) {
      tmp1_output.ys(tmp0_desc, 7, Emoji$$serializer$getInstance(), value.emoji);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(Reaction$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.l5p(encoder, tmp instanceof Reaction ? tmp : THROW_CCE());
  };
  protoOf(Reaction$$serializer).fo = function (decoder) {
    var tmp0_desc = this.k5p_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_input = decoder.fr(tmp0_desc);
    var tmp13_cached = Reaction$Companion$getInstance().j5p_1;
    if (tmp12_input.vr()) {
      tmp4_local0 = tmp12_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp12_input.tr(tmp0_desc, 1, ReactionCountDetails$$serializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp12_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp12_input.tr(tmp0_desc, 3, tmp13_cached[3].n1(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp12_input.tr(tmp0_desc, 4, IntSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp12_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp12_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp12_input.tr(tmp0_desc, 7, Emoji$$serializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp12_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp12_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp12_input.tr(tmp0_desc, 1, ReactionCountDetails$$serializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp12_input.tr(tmp0_desc, 2, BooleanSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp12_input.tr(tmp0_desc, 3, tmp13_cached[3].n1(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp12_input.tr(tmp0_desc, 4, IntSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp12_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp12_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp12_input.tr(tmp0_desc, 7, Emoji$$serializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp12_input.gr(tmp0_desc);
    return Reaction$Reaction_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, null);
  };
  protoOf(Reaction$$serializer).do = function () {
    return this.k5p_1;
  };
  protoOf(Reaction$$serializer).dz = function () {
    var tmp0_cached = Reaction$Companion$getInstance().j5p_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(ReactionCountDetails$$serializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(tmp0_cached[3].n1()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(Emoji$$serializer$getInstance())];
  };
  function Reaction$Reaction_init_$Init$(seen0, count, countDetails, me, burstColors, burstCount, burstMe, meBurst, emoji, serializationConstructorMarker, $this) {
    Reaction$static_init();
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Reaction$$serializer$getInstance().k5p_1);
    }
    if (0 === (seen0 & 1))
      $this.count = null;
    else
      $this.count = count;
    if (0 === (seen0 & 2))
      $this.countDetails = null;
    else
      $this.countDetails = countDetails;
    if (0 === (seen0 & 4))
      $this.me = null;
    else
      $this.me = me;
    if (0 === (seen0 & 8))
      $this.burstColors = null;
    else
      $this.burstColors = burstColors;
    if (0 === (seen0 & 16))
      $this.burstCount = null;
    else
      $this.burstCount = burstCount;
    if (0 === (seen0 & 32))
      $this.burstMe = null;
    else
      $this.burstMe = burstMe;
    if (0 === (seen0 & 64))
      $this.meBurst = null;
    else
      $this.meBurst = meBurst;
    if (0 === (seen0 & 128))
      $this.emoji = null;
    else
      $this.emoji = emoji;
    return $this;
  }
  function Reaction$Reaction_init_$Create$(seen0, count, countDetails, me, burstColors, burstCount, burstMe, meBurst, emoji, serializationConstructorMarker) {
    return Reaction$Reaction_init_$Init$(seen0, count, countDetails, me, burstColors, burstCount, burstMe, meBurst, emoji, serializationConstructorMarker, objectCreate(protoOf(Reaction)));
  }
  function Reaction() {
    Reaction$Companion$getInstance();
    Reaction$static_init();
    this.count = null;
    this.countDetails = null;
    this.me = null;
    this.burstColors = null;
    this.burstCount = null;
    this.burstMe = null;
    this.meBurst = null;
    this.emoji = null;
  }
  protoOf(Reaction).m5p = function (_set____db54di) {
    this.count = _set____db54di;
  };
  protoOf(Reaction).n5p = function () {
    return this.count;
  };
  protoOf(Reaction).o5p = function (_set____db54di) {
    this.countDetails = _set____db54di;
  };
  protoOf(Reaction).p5p = function () {
    return this.countDetails;
  };
  protoOf(Reaction).q5p = function (_set____db54di) {
    this.me = _set____db54di;
  };
  protoOf(Reaction).r5p = function () {
    return this.me;
  };
  protoOf(Reaction).s5p = function (_set____db54di) {
    this.burstColors = _set____db54di;
  };
  protoOf(Reaction).t5p = function () {
    return this.burstColors;
  };
  protoOf(Reaction).u5p = function (_set____db54di) {
    this.burstCount = _set____db54di;
  };
  protoOf(Reaction).v5p = function () {
    return this.burstCount;
  };
  protoOf(Reaction).w5p = function (_set____db54di) {
    this.burstMe = _set____db54di;
  };
  protoOf(Reaction).x5p = function () {
    return this.burstMe;
  };
  protoOf(Reaction).y5p = function (_set____db54di) {
    this.meBurst = _set____db54di;
  };
  protoOf(Reaction).z5p = function () {
    return this.meBurst;
  };
  protoOf(Reaction).p5j = function (_set____db54di) {
    this.emoji = _set____db54di;
  };
  protoOf(Reaction).q5j = function () {
    return this.emoji;
  };
  var ReactionCountDetails$Companion$instance;
  var ReactionCountDetails$$serializer$instance;
  function ReactionCountDetails$$serializer$getInstance() {
    if (ReactionCountDetails$$serializer$instance == null)
      new ReactionCountDetails$$serializer();
    return ReactionCountDetails$$serializer$instance;
  }
  function ReactionCountDetails$Companion() {
  }
  function ReactionCountDetails$$serializer() {
    ReactionCountDetails$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.ReactionCountDetails', this, 2);
    tmp0_serialDesc.oy('burst', true);
    tmp0_serialDesc.oy('normal', true);
    this.a5q_1 = tmp0_serialDesc;
  }
  protoOf(ReactionCountDetails$$serializer).b5q = function (encoder, value) {
    var tmp0_desc = this.a5q_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.burst == null)) {
      tmp1_output.ys(tmp0_desc, 0, IntSerializer$getInstance(), value.burst);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.normal == null)) {
      tmp1_output.ys(tmp0_desc, 1, IntSerializer$getInstance(), value.normal);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ReactionCountDetails$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.b5q(encoder, tmp instanceof ReactionCountDetails ? tmp : THROW_CCE());
  };
  protoOf(ReactionCountDetails$$serializer).fo = function (decoder) {
    var tmp0_desc = this.a5q_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_input = decoder.fr(tmp0_desc);
    if (tmp6_input.vr()) {
      tmp4_local0 = tmp6_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp6_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp6_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp6_input.tr(tmp0_desc, 0, IntSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp6_input.tr(tmp0_desc, 1, IntSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp6_input.gr(tmp0_desc);
    return ReactionCountDetails$ReactionCountDetails_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, null);
  };
  protoOf(ReactionCountDetails$$serializer).do = function () {
    return this.a5q_1;
  };
  protoOf(ReactionCountDetails$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance())];
  };
  function ReactionCountDetails$ReactionCountDetails_init_$Init$(seen0, burst, normal, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, ReactionCountDetails$$serializer$getInstance().a5q_1);
    }
    if (0 === (seen0 & 1))
      $this.burst = null;
    else
      $this.burst = burst;
    if (0 === (seen0 & 2))
      $this.normal = null;
    else
      $this.normal = normal;
    return $this;
  }
  function ReactionCountDetails$ReactionCountDetails_init_$Create$(seen0, burst, normal, serializationConstructorMarker) {
    return ReactionCountDetails$ReactionCountDetails_init_$Init$(seen0, burst, normal, serializationConstructorMarker, objectCreate(protoOf(ReactionCountDetails)));
  }
  function ReactionCountDetails() {
    this.burst = null;
    this.normal = null;
  }
  protoOf(ReactionCountDetails).c5q = function (_set____db54di) {
    this.burst = _set____db54di;
  };
  protoOf(ReactionCountDetails).d5q = function () {
    return this.burst;
  };
  protoOf(ReactionCountDetails).e5q = function (_set____db54di) {
    this.normal = _set____db54di;
  };
  protoOf(ReactionCountDetails).f5q = function () {
    return this.normal;
  };
  var Role$Companion$instance;
  var Role$$serializer$instance;
  function Role$$serializer$getInstance() {
    if (Role$$serializer$instance == null)
      new Role$$serializer();
    return Role$$serializer$instance;
  }
  function Role$Companion() {
  }
  function Role$$serializer() {
    Role$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.Role', this, 10);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('name', true);
    tmp0_serialDesc.oy('color', true);
    tmp0_serialDesc.oy('hoist', true);
    tmp0_serialDesc.oy('icon', true);
    tmp0_serialDesc.oy('unicodeEmoji', true);
    tmp0_serialDesc.oy('position', true);
    tmp0_serialDesc.oy('permissions', true);
    tmp0_serialDesc.oy('managed', true);
    tmp0_serialDesc.oy('mentionable', true);
    this.g5q_1 = tmp0_serialDesc;
  }
  protoOf(Role$$serializer).h5q = function (encoder, value) {
    var tmp0_desc = this.g5q_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.name == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.name);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.color == null)) {
      tmp1_output.ys(tmp0_desc, 2, IntSerializer$getInstance(), value.color);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.hoist == null)) {
      tmp1_output.ys(tmp0_desc, 3, BooleanSerializer$getInstance(), value.hoist);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.icon == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.icon);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.unicodeEmoji == null)) {
      tmp1_output.ys(tmp0_desc, 5, StringSerializer$getInstance(), value.unicodeEmoji);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.position == null)) {
      tmp1_output.ys(tmp0_desc, 6, IntSerializer$getInstance(), value.position);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.permissions == null)) {
      tmp1_output.ys(tmp0_desc, 7, StringSerializer$getInstance(), value.permissions);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.managed == null)) {
      tmp1_output.ys(tmp0_desc, 8, BooleanSerializer$getInstance(), value.managed);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !(value.mentionable == null)) {
      tmp1_output.ys(tmp0_desc, 9, BooleanSerializer$getInstance(), value.mentionable);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(Role$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.h5q(encoder, tmp instanceof Role ? tmp : THROW_CCE());
  };
  protoOf(Role$$serializer).fo = function (decoder) {
    var tmp0_desc = this.g5q_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_input = decoder.fr(tmp0_desc);
    if (tmp14_input.vr()) {
      tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, StringSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, BooleanSerializer$getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp14_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp14_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp14_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp14_input.tr(tmp0_desc, 2, IntSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp14_input.tr(tmp0_desc, 3, BooleanSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp14_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp14_input.tr(tmp0_desc, 5, StringSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp14_input.tr(tmp0_desc, 6, IntSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp14_input.tr(tmp0_desc, 7, StringSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp14_input.tr(tmp0_desc, 8, BooleanSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp14_input.tr(tmp0_desc, 9, BooleanSerializer$getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp14_input.gr(tmp0_desc);
    return Role$Role_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, null);
  };
  protoOf(Role$$serializer).do = function () {
    return this.g5q_1;
  };
  protoOf(Role$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance())];
  };
  function Role$Role_init_$Init$(seen0, id, name, color, hoist, icon, unicodeEmoji, position, permissions, managed, mentionable, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, Role$$serializer$getInstance().g5q_1);
    }
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.name = null;
    else
      $this.name = name;
    if (0 === (seen0 & 4))
      $this.color = null;
    else
      $this.color = color;
    if (0 === (seen0 & 8))
      $this.hoist = null;
    else
      $this.hoist = hoist;
    if (0 === (seen0 & 16))
      $this.icon = null;
    else
      $this.icon = icon;
    if (0 === (seen0 & 32))
      $this.unicodeEmoji = null;
    else
      $this.unicodeEmoji = unicodeEmoji;
    if (0 === (seen0 & 64))
      $this.position = null;
    else
      $this.position = position;
    if (0 === (seen0 & 128))
      $this.permissions = null;
    else
      $this.permissions = permissions;
    if (0 === (seen0 & 256))
      $this.managed = null;
    else
      $this.managed = managed;
    if (0 === (seen0 & 512))
      $this.mentionable = null;
    else
      $this.mentionable = mentionable;
    return $this;
  }
  function Role$Role_init_$Create$(seen0, id, name, color, hoist, icon, unicodeEmoji, position, permissions, managed, mentionable, serializationConstructorMarker) {
    return Role$Role_init_$Init$(seen0, id, name, color, hoist, icon, unicodeEmoji, position, permissions, managed, mentionable, serializationConstructorMarker, objectCreate(protoOf(Role)));
  }
  function Role() {
    this.id = null;
    this.name = null;
    this.color = null;
    this.hoist = null;
    this.icon = null;
    this.unicodeEmoji = null;
    this.position = null;
    this.permissions = null;
    this.managed = null;
    this.mentionable = null;
  }
  protoOf(Role).e5b = function (_set____db54di) {
    this.id = _set____db54di;
  };
  protoOf(Role).f5b = function () {
    return this.id;
  };
  protoOf(Role).h5c = function (_set____db54di) {
    this.name = _set____db54di;
  };
  protoOf(Role).m = function () {
    return this.name;
  };
  protoOf(Role).m5d = function (_set____db54di) {
    this.color = _set____db54di;
  };
  protoOf(Role).n5d = function () {
    return this.color;
  };
  protoOf(Role).i5q = function (_set____db54di) {
    this.hoist = _set____db54di;
  };
  protoOf(Role).j5q = function () {
    return this.hoist;
  };
  protoOf(Role).w5c = function (_set____db54di) {
    this.icon = _set____db54di;
  };
  protoOf(Role).x5c = function () {
    return this.icon;
  };
  protoOf(Role).k5q = function (_set____db54di) {
    this.unicodeEmoji = _set____db54di;
  };
  protoOf(Role).l5q = function () {
    return this.unicodeEmoji;
  };
  protoOf(Role).f5c = function (_set____db54di) {
    this.position = _set____db54di;
  };
  protoOf(Role).g5c = function () {
    return this.position;
  };
  protoOf(Role).u5f = function (_set____db54di) {
    this.permissions = _set____db54di;
  };
  protoOf(Role).v5f = function () {
    return this.permissions;
  };
  protoOf(Role).h5f = function (_set____db54di) {
    this.managed = _set____db54di;
  };
  protoOf(Role).i5f = function () {
    return this.managed;
  };
  protoOf(Role).m5q = function (_set____db54di) {
    this.mentionable = _set____db54di;
  };
  protoOf(Role).n5q = function () {
    return this.mentionable;
  };
  var User$Companion$instance;
  var User$$serializer$instance;
  function User$$serializer$getInstance() {
    if (User$$serializer$instance == null)
      new User$$serializer();
    return User$$serializer$instance;
  }
  function User$Companion() {
  }
  function User$$serializer() {
    User$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.User', this, 18);
    tmp0_serialDesc.oy('id', true);
    tmp0_serialDesc.oy('username', true);
    tmp0_serialDesc.oy('discriminator', true);
    tmp0_serialDesc.oy('globalName', true);
    tmp0_serialDesc.oy('avatar', true);
    tmp0_serialDesc.oy('bot', true);
    tmp0_serialDesc.oy('system', true);
    tmp0_serialDesc.oy('mfaEnabled', true);
    tmp0_serialDesc.oy('banner', true);
    tmp0_serialDesc.oy('accentColor', true);
    tmp0_serialDesc.oy('locale', true);
    tmp0_serialDesc.oy('verified', true);
    tmp0_serialDesc.oy('email', true);
    tmp0_serialDesc.oy('flags', true);
    tmp0_serialDesc.oy('premiumType', true);
    tmp0_serialDesc.oy('publicFlags', true);
    tmp0_serialDesc.oy('clan', true);
    tmp0_serialDesc.oy('primaryGuild', true);
    this.o5q_1 = tmp0_serialDesc;
  }
  protoOf(User$$serializer).p5q = function (encoder, value) {
    var tmp0_desc = this.o5q_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.id == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.id);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.username == null)) {
      tmp1_output.ys(tmp0_desc, 1, StringSerializer$getInstance(), value.username);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.discriminator == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.discriminator);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.globalName == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.globalName);
    }
    if (tmp1_output.ct(tmp0_desc, 4) ? true : !(value.avatar == null)) {
      tmp1_output.ys(tmp0_desc, 4, StringSerializer$getInstance(), value.avatar);
    }
    if (tmp1_output.ct(tmp0_desc, 5) ? true : !(value.bot == null)) {
      tmp1_output.ys(tmp0_desc, 5, BooleanSerializer$getInstance(), value.bot);
    }
    if (tmp1_output.ct(tmp0_desc, 6) ? true : !(value.system == null)) {
      tmp1_output.ys(tmp0_desc, 6, BooleanSerializer$getInstance(), value.system);
    }
    if (tmp1_output.ct(tmp0_desc, 7) ? true : !(value.mfaEnabled == null)) {
      tmp1_output.ys(tmp0_desc, 7, BooleanSerializer$getInstance(), value.mfaEnabled);
    }
    if (tmp1_output.ct(tmp0_desc, 8) ? true : !(value.banner == null)) {
      tmp1_output.ys(tmp0_desc, 8, StringSerializer$getInstance(), value.banner);
    }
    if (tmp1_output.ct(tmp0_desc, 9) ? true : !(value.accentColor == null)) {
      tmp1_output.ys(tmp0_desc, 9, IntSerializer$getInstance(), value.accentColor);
    }
    if (tmp1_output.ct(tmp0_desc, 10) ? true : !(value.locale == null)) {
      tmp1_output.ys(tmp0_desc, 10, StringSerializer$getInstance(), value.locale);
    }
    if (tmp1_output.ct(tmp0_desc, 11) ? true : !(value.verified == null)) {
      tmp1_output.ys(tmp0_desc, 11, BooleanSerializer$getInstance(), value.verified);
    }
    if (tmp1_output.ct(tmp0_desc, 12) ? true : !(value.email == null)) {
      tmp1_output.ys(tmp0_desc, 12, StringSerializer$getInstance(), value.email);
    }
    if (tmp1_output.ct(tmp0_desc, 13) ? true : !(value.flags == null)) {
      tmp1_output.ys(tmp0_desc, 13, IntSerializer$getInstance(), value.flags);
    }
    if (tmp1_output.ct(tmp0_desc, 14) ? true : !(value.premiumType == null)) {
      tmp1_output.ys(tmp0_desc, 14, IntSerializer$getInstance(), value.premiumType);
    }
    if (tmp1_output.ct(tmp0_desc, 15) ? true : !(value.publicFlags == null)) {
      tmp1_output.ys(tmp0_desc, 15, IntSerializer$getInstance(), value.publicFlags);
    }
    if (tmp1_output.ct(tmp0_desc, 16) ? true : !(value.clan == null)) {
      tmp1_output.ys(tmp0_desc, 16, UserPrimaryGuild$$serializer$getInstance(), value.clan);
    }
    if (tmp1_output.ct(tmp0_desc, 17) ? true : !(value.primaryGuild == null)) {
      tmp1_output.ys(tmp0_desc, 17, UserPrimaryGuild$$serializer$getInstance(), value.primaryGuild);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(User$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.p5q(encoder, tmp instanceof User ? tmp : THROW_CCE());
  };
  protoOf(User$$serializer).fo = function (decoder) {
    var tmp0_desc = this.o5q_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = null;
    var tmp10_local6 = null;
    var tmp11_local7 = null;
    var tmp12_local8 = null;
    var tmp13_local9 = null;
    var tmp14_local10 = null;
    var tmp15_local11 = null;
    var tmp16_local12 = null;
    var tmp17_local13 = null;
    var tmp18_local14 = null;
    var tmp19_local15 = null;
    var tmp20_local16 = null;
    var tmp21_local17 = null;
    var tmp22_input = decoder.fr(tmp0_desc);
    if (tmp22_input.vr()) {
      tmp4_local0 = tmp22_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp22_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp22_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp22_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp22_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp22_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp22_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
      tmp11_local7 = tmp22_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
      tmp3_bitMask0 = tmp3_bitMask0 | 128;
      tmp12_local8 = tmp22_input.tr(tmp0_desc, 8, StringSerializer$getInstance(), tmp12_local8);
      tmp3_bitMask0 = tmp3_bitMask0 | 256;
      tmp13_local9 = tmp22_input.tr(tmp0_desc, 9, IntSerializer$getInstance(), tmp13_local9);
      tmp3_bitMask0 = tmp3_bitMask0 | 512;
      tmp14_local10 = tmp22_input.tr(tmp0_desc, 10, StringSerializer$getInstance(), tmp14_local10);
      tmp3_bitMask0 = tmp3_bitMask0 | 1024;
      tmp15_local11 = tmp22_input.tr(tmp0_desc, 11, BooleanSerializer$getInstance(), tmp15_local11);
      tmp3_bitMask0 = tmp3_bitMask0 | 2048;
      tmp16_local12 = tmp22_input.tr(tmp0_desc, 12, StringSerializer$getInstance(), tmp16_local12);
      tmp3_bitMask0 = tmp3_bitMask0 | 4096;
      tmp17_local13 = tmp22_input.tr(tmp0_desc, 13, IntSerializer$getInstance(), tmp17_local13);
      tmp3_bitMask0 = tmp3_bitMask0 | 8192;
      tmp18_local14 = tmp22_input.tr(tmp0_desc, 14, IntSerializer$getInstance(), tmp18_local14);
      tmp3_bitMask0 = tmp3_bitMask0 | 16384;
      tmp19_local15 = tmp22_input.tr(tmp0_desc, 15, IntSerializer$getInstance(), tmp19_local15);
      tmp3_bitMask0 = tmp3_bitMask0 | 32768;
      tmp20_local16 = tmp22_input.tr(tmp0_desc, 16, UserPrimaryGuild$$serializer$getInstance(), tmp20_local16);
      tmp3_bitMask0 = tmp3_bitMask0 | 65536;
      tmp21_local17 = tmp22_input.tr(tmp0_desc, 17, UserPrimaryGuild$$serializer$getInstance(), tmp21_local17);
      tmp3_bitMask0 = tmp3_bitMask0 | 131072;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp22_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp22_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp22_input.tr(tmp0_desc, 1, StringSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp22_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp22_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp22_input.tr(tmp0_desc, 4, StringSerializer$getInstance(), tmp8_local4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp22_input.tr(tmp0_desc, 5, BooleanSerializer$getInstance(), tmp9_local5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp22_input.tr(tmp0_desc, 6, BooleanSerializer$getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          case 7:
            tmp11_local7 = tmp22_input.tr(tmp0_desc, 7, BooleanSerializer$getInstance(), tmp11_local7);
            tmp3_bitMask0 = tmp3_bitMask0 | 128;
            break;
          case 8:
            tmp12_local8 = tmp22_input.tr(tmp0_desc, 8, StringSerializer$getInstance(), tmp12_local8);
            tmp3_bitMask0 = tmp3_bitMask0 | 256;
            break;
          case 9:
            tmp13_local9 = tmp22_input.tr(tmp0_desc, 9, IntSerializer$getInstance(), tmp13_local9);
            tmp3_bitMask0 = tmp3_bitMask0 | 512;
            break;
          case 10:
            tmp14_local10 = tmp22_input.tr(tmp0_desc, 10, StringSerializer$getInstance(), tmp14_local10);
            tmp3_bitMask0 = tmp3_bitMask0 | 1024;
            break;
          case 11:
            tmp15_local11 = tmp22_input.tr(tmp0_desc, 11, BooleanSerializer$getInstance(), tmp15_local11);
            tmp3_bitMask0 = tmp3_bitMask0 | 2048;
            break;
          case 12:
            tmp16_local12 = tmp22_input.tr(tmp0_desc, 12, StringSerializer$getInstance(), tmp16_local12);
            tmp3_bitMask0 = tmp3_bitMask0 | 4096;
            break;
          case 13:
            tmp17_local13 = tmp22_input.tr(tmp0_desc, 13, IntSerializer$getInstance(), tmp17_local13);
            tmp3_bitMask0 = tmp3_bitMask0 | 8192;
            break;
          case 14:
            tmp18_local14 = tmp22_input.tr(tmp0_desc, 14, IntSerializer$getInstance(), tmp18_local14);
            tmp3_bitMask0 = tmp3_bitMask0 | 16384;
            break;
          case 15:
            tmp19_local15 = tmp22_input.tr(tmp0_desc, 15, IntSerializer$getInstance(), tmp19_local15);
            tmp3_bitMask0 = tmp3_bitMask0 | 32768;
            break;
          case 16:
            tmp20_local16 = tmp22_input.tr(tmp0_desc, 16, UserPrimaryGuild$$serializer$getInstance(), tmp20_local16);
            tmp3_bitMask0 = tmp3_bitMask0 | 65536;
            break;
          case 17:
            tmp21_local17 = tmp22_input.tr(tmp0_desc, 17, UserPrimaryGuild$$serializer$getInstance(), tmp21_local17);
            tmp3_bitMask0 = tmp3_bitMask0 | 131072;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp22_input.gr(tmp0_desc);
    return User$User_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, tmp11_local7, tmp12_local8, tmp13_local9, tmp14_local10, tmp15_local11, tmp16_local12, tmp17_local13, tmp18_local14, tmp19_local15, tmp20_local16, tmp21_local17, null);
  };
  protoOf(User$$serializer).do = function () {
    return this.o5q_1;
  };
  protoOf(User$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(IntSerializer$getInstance()), get_nullable(UserPrimaryGuild$$serializer$getInstance()), get_nullable(UserPrimaryGuild$$serializer$getInstance())];
  };
  function User$User_init_$Init$(seen0, id, username, discriminator, globalName, avatar, bot, system, mfaEnabled, banner, accentColor, locale, verified, email, flags, premiumType, publicFlags, clan, primaryGuild, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, User$$serializer$getInstance().o5q_1);
    }
    if (0 === (seen0 & 1))
      $this.id = null;
    else
      $this.id = id;
    if (0 === (seen0 & 2))
      $this.username = null;
    else
      $this.username = username;
    if (0 === (seen0 & 4))
      $this.discriminator = null;
    else
      $this.discriminator = discriminator;
    if (0 === (seen0 & 8))
      $this.globalName = null;
    else
      $this.globalName = globalName;
    if (0 === (seen0 & 16))
      $this.avatar = null;
    else
      $this.avatar = avatar;
    if (0 === (seen0 & 32))
      $this.bot = null;
    else
      $this.bot = bot;
    if (0 === (seen0 & 64))
      $this.system = null;
    else
      $this.system = system;
    if (0 === (seen0 & 128))
      $this.mfaEnabled = null;
    else
      $this.mfaEnabled = mfaEnabled;
    if (0 === (seen0 & 256))
      $this.banner = null;
    else
      $this.banner = banner;
    if (0 === (seen0 & 512))
      $this.accentColor = null;
    else
      $this.accentColor = accentColor;
    if (0 === (seen0 & 1024))
      $this.locale = null;
    else
      $this.locale = locale;
    if (0 === (seen0 & 2048))
      $this.verified = null;
    else
      $this.verified = verified;
    if (0 === (seen0 & 4096))
      $this.email = null;
    else
      $this.email = email;
    if (0 === (seen0 & 8192))
      $this.flags = null;
    else
      $this.flags = flags;
    if (0 === (seen0 & 16384))
      $this.premiumType = null;
    else
      $this.premiumType = premiumType;
    if (0 === (seen0 & 32768))
      $this.publicFlags = null;
    else
      $this.publicFlags = publicFlags;
    if (0 === (seen0 & 65536))
      $this.clan = null;
    else
      $this.clan = clan;
    if (0 === (seen0 & 131072))
      $this.primaryGuild = null;
    else
      $this.primaryGuild = primaryGuild;
    return $this;
  }
  function User$User_init_$Create$(seen0, id, username, discriminator, globalName, avatar, bot, system, mfaEnabled, banner, accentColor, locale, verified, email, flags, premiumType, publicFlags, clan, primaryGuild, serializationConstructorMarker) {
    return User$User_init_$Init$(seen0, id, username, discriminator, globalName, avatar, bot, system, mfaEnabled, banner, accentColor, locale, verified, email, flags, premiumType, publicFlags, clan, primaryGuild, serializationConstructorMarker, objectCreate(protoOf(User)));
  }
  function User() {
    this.id = null;
    this.username = null;
    this.discriminator = null;
    this.globalName = null;
    this.avatar = null;
    this.bot = null;
    this.system = null;
    this.mfaEnabled = null;
    this.banner = null;
    this.accentColor = null;
    this.locale = null;
    this.verified = null;
    this.email = null;
    this.flags = null;
    this.premiumType = null;
    this.publicFlags = null;
    this.clan = null;
    this.primaryGuild = null;
  }
  protoOf(User).e5b = function (_set____db54di) {
    this.id = _set____db54di;
  };
  protoOf(User).f5b = function () {
    return this.id;
  };
  protoOf(User).q5q = function (_set____db54di) {
    this.username = _set____db54di;
  };
  protoOf(User).r5q = function () {
    return this.username;
  };
  protoOf(User).s5q = function (_set____db54di) {
    this.discriminator = _set____db54di;
  };
  protoOf(User).m1h = function () {
    return this.discriminator;
  };
  protoOf(User).t5q = function (_set____db54di) {
    this.globalName = _set____db54di;
  };
  protoOf(User).u5q = function () {
    return this.globalName;
  };
  protoOf(User).a5h = function (_set____db54di) {
    this.avatar = _set____db54di;
  };
  protoOf(User).b5h = function () {
    return this.avatar;
  };
  protoOf(User).v5q = function (_set____db54di) {
    this.bot = _set____db54di;
  };
  protoOf(User).w5q = function () {
    return this.bot;
  };
  protoOf(User).x5q = function (_set____db54di) {
    this.system = _set____db54di;
  };
  protoOf(User).y5q = function () {
    return this.system;
  };
  protoOf(User).z5q = function (_set____db54di) {
    this.mfaEnabled = _set____db54di;
  };
  protoOf(User).a5r = function () {
    return this.mfaEnabled;
  };
  protoOf(User).i5g = function (_set____db54di) {
    this.banner = _set____db54di;
  };
  protoOf(User).j5g = function () {
    return this.banner;
  };
  protoOf(User).k5n = function (_set____db54di) {
    this.accentColor = _set____db54di;
  };
  protoOf(User).l5n = function () {
    return this.accentColor;
  };
  protoOf(User).b5r = function (_set____db54di) {
    this.locale = _set____db54di;
  };
  protoOf(User).c5r = function () {
    return this.locale;
  };
  protoOf(User).d5r = function (_set____db54di) {
    this.verified = _set____db54di;
  };
  protoOf(User).e5r = function () {
    return this.verified;
  };
  protoOf(User).f5r = function (_set____db54di) {
    this.email = _set____db54di;
  };
  protoOf(User).g5r = function () {
    return this.email;
  };
  protoOf(User).l5h = function (_set____db54di) {
    this.flags = _set____db54di;
  };
  protoOf(User).m5h = function () {
    return this.flags;
  };
  protoOf(User).h5r = function (_set____db54di) {
    this.premiumType = _set____db54di;
  };
  protoOf(User).i5r = function () {
    return this.premiumType;
  };
  protoOf(User).j5r = function (_set____db54di) {
    this.publicFlags = _set____db54di;
  };
  protoOf(User).k5r = function () {
    return this.publicFlags;
  };
  protoOf(User).l5r = function (_set____db54di) {
    this.clan = _set____db54di;
  };
  protoOf(User).m5r = function () {
    return this.clan;
  };
  protoOf(User).n5r = function (_set____db54di) {
    this.primaryGuild = _set____db54di;
  };
  protoOf(User).o5r = function () {
    return this.primaryGuild;
  };
  var UserPrimaryGuild$Companion$instance;
  var UserPrimaryGuild$$serializer$instance;
  function UserPrimaryGuild$$serializer$getInstance() {
    if (UserPrimaryGuild$$serializer$instance == null)
      new UserPrimaryGuild$$serializer();
    return UserPrimaryGuild$$serializer$instance;
  }
  function UserPrimaryGuild$Companion() {
  }
  function UserPrimaryGuild$$serializer() {
    UserPrimaryGuild$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.entity.UserPrimaryGuild', this, 4);
    tmp0_serialDesc.oy('identityGuildId', true);
    tmp0_serialDesc.oy('identityEnabled', true);
    tmp0_serialDesc.oy('tag', true);
    tmp0_serialDesc.oy('badge', true);
    this.p5r_1 = tmp0_serialDesc;
  }
  protoOf(UserPrimaryGuild$$serializer).q5r = function (encoder, value) {
    var tmp0_desc = this.p5r_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    if (tmp1_output.ct(tmp0_desc, 0) ? true : !(value.identityGuildId == null)) {
      tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.identityGuildId);
    }
    if (tmp1_output.ct(tmp0_desc, 1) ? true : !(value.identityEnabled == null)) {
      tmp1_output.ys(tmp0_desc, 1, BooleanSerializer$getInstance(), value.identityEnabled);
    }
    if (tmp1_output.ct(tmp0_desc, 2) ? true : !(value.tag == null)) {
      tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.tag);
    }
    if (tmp1_output.ct(tmp0_desc, 3) ? true : !(value.badge == null)) {
      tmp1_output.ys(tmp0_desc, 3, StringSerializer$getInstance(), value.badge);
    }
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(UserPrimaryGuild$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.q5r(encoder, tmp instanceof UserPrimaryGuild ? tmp : THROW_CCE());
  };
  protoOf(UserPrimaryGuild$$serializer).fo = function (decoder) {
    var tmp0_desc = this.p5r_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.fr(tmp0_desc);
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, BooleanSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, BooleanSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, StringSerializer$getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return UserPrimaryGuild$UserPrimaryGuild_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(UserPrimaryGuild$$serializer).do = function () {
    return this.p5r_1;
  };
  protoOf(UserPrimaryGuild$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(StringSerializer$getInstance()), get_nullable(StringSerializer$getInstance())];
  };
  function UserPrimaryGuild$UserPrimaryGuild_init_$Init$(seen0, identityGuildId, identityEnabled, tag, badge, serializationConstructorMarker, $this) {
    if (!(0 === (0 & seen0))) {
      throwMissingFieldException(seen0, 0, UserPrimaryGuild$$serializer$getInstance().p5r_1);
    }
    if (0 === (seen0 & 1))
      $this.identityGuildId = null;
    else
      $this.identityGuildId = identityGuildId;
    if (0 === (seen0 & 2))
      $this.identityEnabled = null;
    else
      $this.identityEnabled = identityEnabled;
    if (0 === (seen0 & 4))
      $this.tag = null;
    else
      $this.tag = tag;
    if (0 === (seen0 & 8))
      $this.badge = null;
    else
      $this.badge = badge;
    return $this;
  }
  function UserPrimaryGuild$UserPrimaryGuild_init_$Create$(seen0, identityGuildId, identityEnabled, tag, badge, serializationConstructorMarker) {
    return UserPrimaryGuild$UserPrimaryGuild_init_$Init$(seen0, identityGuildId, identityEnabled, tag, badge, serializationConstructorMarker, objectCreate(protoOf(UserPrimaryGuild)));
  }
  function UserPrimaryGuild() {
    this.identityGuildId = null;
    this.identityEnabled = null;
    this.tag = null;
    this.badge = null;
  }
  protoOf(UserPrimaryGuild).r5r = function (_set____db54di) {
    this.identityGuildId = _set____db54di;
  };
  protoOf(UserPrimaryGuild).s5r = function () {
    return this.identityGuildId;
  };
  protoOf(UserPrimaryGuild).t5r = function (_set____db54di) {
    this.identityEnabled = _set____db54di;
  };
  protoOf(UserPrimaryGuild).u5r = function () {
    return this.identityEnabled;
  };
  protoOf(UserPrimaryGuild).v5r = function (_set____db54di) {
    this.tag = _set____db54di;
  };
  protoOf(UserPrimaryGuild).w5r = function () {
    return this.tag;
  };
  protoOf(UserPrimaryGuild).x5r = function (_set____db54di) {
    this.badge = _set____db54di;
  };
  protoOf(UserPrimaryGuild).y5r = function () {
    return this.badge;
  };
  function FileContent(filename, bytes) {
    this.filename = filename;
    this.bytes = bytes;
    this.description = null;
  }
  protoOf(FileContent).z5r = function (_set____db54di) {
    this.filename = _set____db54di;
  };
  protoOf(FileContent).h5b = function () {
    return this.filename;
  };
  protoOf(FileContent).a5s = function (_set____db54di) {
    this.bytes = _set____db54di;
  };
  protoOf(FileContent).b5s = function () {
    return this.bytes;
  };
  protoOf(FileContent).i5b = function (_set____db54di) {
    this.description = _set____db54di;
  };
  protoOf(FileContent).j5b = function () {
    return this.description;
  };
  var RateLimit$Companion$instance;
  function RateLimit$Companion$getInstance() {
    return RateLimit$Companion$instance;
  }
  var RateLimit$static_init_state;
  function RateLimit$static_init() {
    var state = RateLimit$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(RateLimit);
    }
    RateLimit$static_init_state = 0;
    try {
      if (RateLimit$Companion$instance == null)
        new RateLimit$Companion();
    } catch ($p) {
      var reason = $p;
      RateLimit$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function RateLimit$Companion() {
    this.c5s_1 = 'X-RateLimit-Limit';
    this.d5s_1 = 'X-RateLimit-Remaining';
    this.e5s_1 = 'X-RateLimit-Reset';
    this.f5s_1 = 'X-RateLimit-Bucket';
  }
  protoOf(RateLimit$Companion).of = function (response) {
    try {
      var limit = response.l54_1.n2('X-RateLimit-Limit');
      var remaining = response.l54_1.n2('X-RateLimit-Remaining');
      var reset = response.l54_1.n2('X-RateLimit-Reset');
      var bucket = response.l54_1.n2('X-RateLimit-Bucket');
      // Inline function 'kotlin.also' call
      var this_0 = new RateLimit();
      var tmp;
      if (limit == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.collections.isNotEmpty' call
        tmp = !limit.r();
      }
      if (tmp === true) {
        this_0.limit = toInt(limit.d1(0));
      }
      var tmp_0;
      if (remaining == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.collections.isNotEmpty' call
        tmp_0 = !remaining.r();
      }
      if (tmp_0 === true) {
        this_0.remaining = toInt(remaining.d1(0));
      }
      var tmp_1;
      if (reset == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.collections.isNotEmpty' call
        tmp_1 = !reset.r();
      }
      if (tmp_1 === true) {
        this_0.reset = Instant$Companion$getInstance().gl(numberToLong(toDouble(reset.d1(0))));
      }
      var tmp_2;
      if (bucket == null) {
        tmp_2 = null;
      } else {
        // Inline function 'kotlin.collections.isNotEmpty' call
        tmp_2 = !bucket.r();
      }
      if (tmp_2 === true) {
        this_0.bucket = bucket.d1(0);
      }
      return this_0;
    } catch ($p) {
      if ($p instanceof Exception) {
        var e = $p;
        return null;
      } else {
        throw $p;
      }
    }
  };
  function RateLimit() {
    this.limit = 0;
    this.remaining = 0;
    this.reset = null;
    this.bucket = null;
  }
  protoOf(RateLimit).g5s = function (_set____db54di) {
    this.limit = _set____db54di;
  };
  protoOf(RateLimit).j5a = function () {
    return this.limit;
  };
  protoOf(RateLimit).h5s = function (_set____db54di) {
    this.remaining = _set____db54di;
  };
  protoOf(RateLimit).i5s = function () {
    return this.remaining;
  };
  protoOf(RateLimit).j5s = function (_set____db54di) {
    this.reset = _set____db54di;
  };
  protoOf(RateLimit).k5s = function () {
    return this.reset;
  };
  protoOf(RateLimit).l5s = function (_set____db54di) {
    this.bucket = _set____db54di;
  };
  protoOf(RateLimit).m5s = function () {
    return this.bucket;
  };
  function Response(data) {
    this.data = data;
    this.limit = null;
    this.json = null;
  }
  protoOf(Response).n5s = function (_set____db54di) {
    this.data = _set____db54di;
  };
  protoOf(Response).o5s = function () {
    return this.data;
  };
  protoOf(Response).p5s = function (_set____db54di) {
    this.limit = _set____db54di;
  };
  protoOf(Response).j5a = function () {
    return this.limit;
  };
  protoOf(Response).q5s = function (_set____db54di) {
    this.json = _set____db54di;
  };
  protoOf(Response).l1b = function () {
    return this.json;
  };
  function ResponseUnit() {
    this.limit = null;
  }
  protoOf(ResponseUnit).p5s = function (_set____db54di) {
    this.limit = _set____db54di;
  };
  protoOf(ResponseUnit).j5a = function () {
    return this.limit;
  };
  var AnySerializer$instance;
  function AnySerializer$getInstance() {
    if (AnySerializer$instance == null)
      new AnySerializer();
    return AnySerializer$instance;
  }
  function AnySerializer$toAny($this, $receiver) {
    if ($receiver instanceof JsonPrimitive) {
      var tmp;
      if ($receiver.o1b()) {
        tmp = $receiver.p1b();
      } else if (!(get_intOrNull($receiver) == null)) {
        tmp = get_int($receiver);
      } else if (!(get_longOrNull($receiver) == null)) {
        tmp = get_long($receiver);
      } else if (!(get_floatOrNull($receiver) == null)) {
        tmp = get_float($receiver);
      } else if (!(get_doubleOrNull($receiver) == null)) {
        tmp = get_double($receiver);
      } else if (!(get_booleanOrNull($receiver) == null)) {
        tmp = get_boolean($receiver);
      } else {
        throw IllegalStateException$IllegalStateException_init_$Create$("Can't deserialize unknown type: " + $receiver.toString());
      }
      return tmp;
    } else {
      if ($receiver instanceof JsonArray) {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault($receiver, 10));
        var _iterator__ex2g4s = $receiver.t();
        while (_iterator__ex2g4s.u()) {
          var item = _iterator__ex2g4s.v();
          var tmp$ret$2 = AnySerializer$toAny(AnySerializer$getInstance(), item);
          destination.c1(tmp$ret$2);
        }
        return destination;
      } else {
        if ($receiver instanceof JsonObject) {
          // Inline function 'kotlin.collections.map' call
          // Inline function 'kotlin.collections.mapTo' call
          var destination_0 = ArrayList$ArrayList_init_$Create$($receiver.e1());
          // Inline function 'kotlin.collections.iterator' call
          var _iterator__ex2g4s_0 = $receiver.l1().t();
          while (_iterator__ex2g4s_0.u()) {
            var item_0 = _iterator__ex2g4s_0.v();
            var tmp$ret$6 = to(item_0.m1(), AnySerializer$toAny(AnySerializer$getInstance(), item_0.n1()));
            destination_0.c1(tmp$ret$6);
          }
          return toMap(destination_0);
        } else {
          throwNoWhenBranchMatchedException($receiver);
        }
      }
    }
  }
  function AnySerializer$AnySerializer$additionalSerializer$lambda(_unused_var__etf5q3, _unused_var__etf5q3_0) {
    return false;
  }
  function AnySerializer() {
    AnySerializer$instance = this;
    this.r5s_1 = AnySerializer$AnySerializer$additionalSerializer$lambda;
    this.s5s_1 = buildClassSerialDescriptor('Any', []);
  }
  protoOf(AnySerializer).do = function () {
    return this.s5s_1;
  };
  protoOf(AnySerializer).fo = function (decoder) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!isInterface(decoder, JsonDecoder)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var element = decoder.m1b();
    return AnySerializer$toAny(this, element);
  };
  protoOf(AnySerializer).t5s = function (encoder, value) {
    if (typeof value === 'number') {
      encoder.es(value);
    } else {
      if (typeof value === 'bigint') {
        encoder.fs(value);
      } else {
        if (typeof value === 'number') {
          encoder.ds(value);
        } else {
          if (typeof value === 'number') {
            encoder.gs(value);
          } else {
            if (typeof value === 'number') {
              encoder.hs(value);
            } else {
              if (typeof value === 'string') {
                encoder.js(value);
              } else {
                if (typeof value === 'boolean') {
                  encoder.bs(value);
                } else {
                  if (value instanceof Enum) {
                    encoder.js(toString(this));
                  } else {
                    if (!this.r5s_1(encoder, value)) {
                      println("Can't serialize unknown type: " + toString(getKClassFromExpression(value)));
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  };
  protoOf(AnySerializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t5s(encoder, tmp);
  };
  function DiscordImpl(apiHost, token) {
    this.u5s_1 = apiHost;
    this.v5s_1 = token;
    this.w5s_1 = new UsersResourceImpl(this.u5s_1, this.v5s_1);
    this.x5s_1 = new ChannelsResourceImpl(this.u5s_1, this.v5s_1);
    this.y5s_1 = new MessagesResourceImpl(this.u5s_1, this.v5s_1);
    this.z5s_1 = new ReactionsResourceImpl(this.u5s_1, this.v5s_1);
    this.a5t_1 = new GuildsResourceImpl(this.u5s_1, this.v5s_1);
    this.b5t_1 = new GatewayResourceImpl(this.u5s_1, this.v5s_1);
  }
  protoOf(DiscordImpl).l57 = function () {
    return this.u5s_1;
  };
  protoOf(DiscordImpl).m57 = function () {
    return this.v5s_1;
  };
  protoOf(DiscordImpl).users = function () {
    return this.w5s_1;
  };
  protoOf(DiscordImpl).channels = function () {
    return this.x5s_1;
  };
  protoOf(DiscordImpl).messages = function () {
    return this.y5s_1;
  };
  protoOf(DiscordImpl).reactions = function () {
    return this.z5s_1;
  };
  protoOf(DiscordImpl).guilds = function () {
    return this.a5t_1;
  };
  protoOf(DiscordImpl).gateway = function () {
    return this.b5t_1;
  };
  var InternalUtility$instance;
  function InternalUtility$getInstance() {
    if (InternalUtility$instance == null)
      new InternalUtility();
    return InternalUtility$instance;
  }
  function InternalUtility$InternalUtility$json$lambda($this$Json) {
    $this$Json.y19_1 = false;
    $this$Json.x19_1 = true;
    $this$Json.z19_1 = true;
    $this$Json.h1a_1 = JsonNamingStrategy$Builtins$getInstance().g1d_1;
    // Inline function 'kotlinx.serialization.modules.SerializersModule' call
    var builder = new SerializersModuleBuilder();
    builder.g18(PrimitiveClasses$getInstance().ib(), AnySerializer$getInstance());
    $this$Json.o1a_1 = builder.rw();
    return Unit$instance;
  }
  function InternalUtility() {
    InternalUtility$instance = this;
    this.c5t_1 = Json(VOID, InternalUtility$InternalUtility$json$lambda);
  }
  var AbstractResourceImpl$Companion$instance;
  var AbstractResourceImpl$static_init_state;
  function AbstractResourceImpl$Companion() {
    this.d5t_1 = 'kdiscord (https://github.com/uakihir0/kdiscord, 0.0.1)';
  }
  function AbstractResourceImpl(uri, token) {
    this.e5t_1 = uri;
    this.f5t_1 = token;
  }
  protoOf(AbstractResourceImpl).g5t = function (_this__u8e3s4) {
    return _this__u8e3s4.q53('Authorization', this.f5t_1).q53('User-Agent', 'kdiscord (https://github.com/uakihir0/kdiscord, 0.0.1)');
  };
  protoOf(AbstractResourceImpl).h5t = function (response) {
    var exception = DiscordException$DiscordException_init_$Create$_0(response.k54_1, response.o54());
    if (response.k54_1 === 429) {
      try {
        var body = get_jsonObject(InternalUtility$getInstance().c5t_1.g19(response.o54()));
        var tmp0_safe_receiver = body.u1b('retry_after');
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
        exception.p57_1 = tmp1_safe_receiver == null ? null : get_doubleOrNull(tmp1_safe_receiver);
      } catch ($p) {
        if ($p instanceof Exception) {
          var e = $p;
        } else {
          throw $p;
        }
      }
    }
    return exception;
  };
  protoOf(AbstractResourceImpl).i5t = function (_this__u8e3s4, key, value) {
    if (!(value == null)) {
      _this__u8e3s4.r53(key, value);
    }
    return _this__u8e3s4;
  };
  var ChannelsResourceImpl$CreateDmBody$Companion$instance;
  var ChannelsResourceImpl$CreateDmBody$$serializer$instance;
  function ChannelsResourceImpl$CreateDmBody$$serializer$getInstance() {
    if (ChannelsResourceImpl$CreateDmBody$$serializer$instance == null)
      new ChannelsResourceImpl$CreateDmBody$$serializer();
    return ChannelsResourceImpl$CreateDmBody$$serializer$instance;
  }
  function ChannelsResourceImpl$CreateDmBody$Companion() {
  }
  function ChannelsResourceImpl$CreateDmBody$$serializer() {
    ChannelsResourceImpl$CreateDmBody$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.internal.api.ChannelsResourceImpl.CreateDmBody', this, 1);
    tmp0_serialDesc.oy('recipientId', false);
    this.j5t_1 = tmp0_serialDesc;
  }
  protoOf(ChannelsResourceImpl$CreateDmBody$$serializer).k5t = function (encoder, value) {
    var tmp0_desc = this.j5t_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    tmp1_output.us(tmp0_desc, 0, value.l5t_1);
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(ChannelsResourceImpl$CreateDmBody$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.k5t(encoder, tmp instanceof ChannelsResourceImpl$CreateDmBody ? tmp : THROW_CCE());
  };
  protoOf(ChannelsResourceImpl$CreateDmBody$$serializer).fo = function (decoder) {
    var tmp0_desc = this.j5t_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_input = decoder.fr(tmp0_desc);
    if (tmp5_input.vr()) {
      tmp4_local0 = tmp5_input.pr(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp5_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp5_input.pr(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp5_input.gr(tmp0_desc);
    return ChannelsResourceImpl$CreateDmBody$CreateDmBody_init_$Create$(tmp3_bitMask0, tmp4_local0, null);
  };
  protoOf(ChannelsResourceImpl$CreateDmBody$$serializer).do = function () {
    return this.j5t_1;
  };
  protoOf(ChannelsResourceImpl$CreateDmBody$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance()];
  };
  function ChannelsResourceImpl$CreateDmBody$CreateDmBody_init_$Init$(seen0, recipientId, serializationConstructorMarker, $this) {
    if (!(1 === (1 & seen0))) {
      throwMissingFieldException(seen0, 1, ChannelsResourceImpl$CreateDmBody$$serializer$getInstance().j5t_1);
    }
    $this.l5t_1 = recipientId;
    return $this;
  }
  function ChannelsResourceImpl$CreateDmBody$CreateDmBody_init_$Create$(seen0, recipientId, serializationConstructorMarker) {
    return ChannelsResourceImpl$CreateDmBody$CreateDmBody_init_$Init$(seen0, recipientId, serializationConstructorMarker, objectCreate(protoOf(ChannelsResourceImpl$CreateDmBody)));
  }
  var ChannelsResourceImpl$static_init_state;
  function ChannelsResourceImpl$static_init() {
    var state = ChannelsResourceImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelsResourceImpl);
    }
    ChannelsResourceImpl$static_init_state = 0;
  }
  function ChannelsResourceImpl$CreateDmBody(recipientId) {
    this.l5t_1 = recipientId;
  }
  function ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda(this$0, $channelId, resultContinuation) {
    this.u5t_1 = this$0;
    this.v5t_1 = $channelId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.u5t_1.g5t((new HttpRequest()).o53(this.u5t_1.e5t_1 + '/channels/' + this.v5t_1)).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda).z2n = function ($this$withContext, completion) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda(this.u5t_1, this.v5t_1, completion);
    i.w5t_1 = $this$withContext;
    return i;
  };
  function ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda_0(this$0, $channelId, resultContinuation) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda(this$0, $channelId, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda(this$0, $channelId, resultContinuation) {
    this.h5u_1 = this$0;
    this.i5u_1 = $channelId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda).k5u = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.k5u(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.h5u_1.r57(this.i5u_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda(this.h5u_1, this.i5u_1, completion);
    i.j5u_1 = $this$toBlocking;
    return i;
  };
  function ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda_0(this$0, $channelId, resultContinuation) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda(this$0, $channelId, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.k5u($this$toBlocking, $completion);
    }, 1);
  }
  function ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda(this$0, resultContinuation) {
    this.t5u_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.t5u_1.g5t((new HttpRequest()).o53(this.t5u_1.e5t_1 + '/users/@me/channels')).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda).z2n = function ($this$withContext, completion) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda(this.t5u_1, completion);
    i.u5u_1 = $this$withContext;
    return i;
  };
  function ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda_0(this$0, resultContinuation) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda(this$0, resultContinuation) {
    this.d5v_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda).f5v = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.f5v(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.d5v_1.u57(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda(this.d5v_1, completion);
    i.e5v_1 = $this$toBlocking;
    return i;
  };
  function ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda_0(this$0, resultContinuation) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.f5v($this$toBlocking, $completion);
    }, 1);
  }
  function ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda(this$0, $request, resultContinuation) {
    this.o5v_1 = this$0;
    this.p5v_1 = $request;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            var tmp_0 = this.o5v_1.g5t((new HttpRequest()).o53(this.o5v_1.e5t_1 + '/users/@me/channels')).p53(MediaType$getInstance().y5t_1);
            var tmp0 = InternalUtility$getInstance();
            var obj = new ChannelsResourceImpl$CreateDmBody(this.p5v_1.recipientId);
            var this_0 = tmp0.c5t_1;
            var this_1 = this_0.ur();
            var this_2 = serializer(this_1, createKType(getKClass(ChannelsResourceImpl$CreateDmBody), arrayOf([]), false));
            suspendResult = tmp_0.x51(this_0.c19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj)).u53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda).z2n = function ($this$withContext, completion) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda(this.o5v_1, this.p5v_1, completion);
    i.q5v_1 = $this$withContext;
    return i;
  };
  function ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda_0(this$0, $request, resultContinuation) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda(this$0, $request, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda(this$0, $request, resultContinuation) {
    this.z5v_1 = this$0;
    this.a5w_1 = $request;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda).k5u = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.k5u(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.z5v_1.x57(this.a5w_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda(this.z5v_1, this.a5w_1, completion);
    i.b5w_1 = $this$toBlocking;
    return i;
  };
  function ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda_0(this$0, $request, resultContinuation) {
    var i = new ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda(this$0, $request, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.k5u($this$toBlocking, $completion);
    }, 1);
  }
  function ChannelsResourceImpl$$getChannelCOROUTINE$(_this__u8e3s4, channelId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k5w_1 = _this__u8e3s4;
    this.l5w_1 = channelId;
  }
  protoOf(ChannelsResourceImpl$$getChannelCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.p5w_1 = this.k5w_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.o5w_1 = this.p5w_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, ChannelsResourceImpl$ChannelsResourceImpl$getChannel$slambda_0(this.k5w_1, this.l5w_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.n5w_1 = suspendResult;
            var containsArg = this.n5w_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.n5w_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(Channel), arrayOf([]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.n5w_1);
              this_3.json = this.n5w_1.o54();
              this.m5w_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.o5w_1.h5t(this.n5w_1);
          case 4:
            return this.m5w_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function ChannelsResourceImpl$$getChannel$suspendBridgeCOROUTINE$(_this__u8e3s4, channelId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y5w_1 = _this__u8e3s4;
    this.z5w_1 = channelId;
  }
  protoOf(ChannelsResourceImpl$$getChannel$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.y5w_1.getChannel === protoOf(ChannelsResourceImpl).getChannel) {
              this.m8_1 = 2;
              suspendResult = this.y5w_1.q57(this.z5w_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.y5w_1.getChannel(this.z5w_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.a5x_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.a5x_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.a5x_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ChannelsResourceImpl$$listDmChannelsCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l5x_1 = _this__u8e3s4;
  }
  protoOf(ChannelsResourceImpl$$listDmChannelsCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.p5x_1 = this.l5x_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.o5x_1 = this.p5x_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, ChannelsResourceImpl$ChannelsResourceImpl$listDmChannels$slambda_0(this.l5x_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.n5x_1 = suspendResult;
            var containsArg = this.n5x_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.n5x_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(PrimitiveClasses$getInstance().sb(), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Channel), arrayOf([]), false))]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.n5x_1);
              this_3.json = this.n5x_1.o54();
              this.m5x_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.o5x_1.h5t(this.n5x_1);
          case 4:
            return this.m5x_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function ChannelsResourceImpl$$listDmChannels$suspendBridgeCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y5x_1 = _this__u8e3s4;
  }
  protoOf(ChannelsResourceImpl$$listDmChannels$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.y5x_1.listDmChannels === protoOf(ChannelsResourceImpl).listDmChannels) {
              this.m8_1 = 2;
              suspendResult = this.y5x_1.t57(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.y5x_1.listDmChannels(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.z5x_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.z5x_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.z5x_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ChannelsResourceImpl$$createDmCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.i5y_1 = _this__u8e3s4;
    this.j5y_1 = request;
  }
  protoOf(ChannelsResourceImpl$$createDmCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.n5y_1 = this.i5y_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.m5y_1 = this.n5y_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, ChannelsResourceImpl$ChannelsResourceImpl$createDm$slambda_0(this.i5y_1, this.j5y_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.l5y_1 = suspendResult;
            var containsArg = this.l5y_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.l5y_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(Channel), arrayOf([]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.l5y_1);
              this_3.json = this.l5y_1.o54();
              this.k5y_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.m5y_1.h5t(this.l5y_1);
          case 4:
            return this.k5y_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function ChannelsResourceImpl$$createDm$suspendBridgeCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w5y_1 = _this__u8e3s4;
    this.x5y_1 = request;
  }
  protoOf(ChannelsResourceImpl$$createDm$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.w5y_1.createDm === protoOf(ChannelsResourceImpl).createDm) {
              this.m8_1 = 2;
              suspendResult = this.w5y_1.w57(this.x5y_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.w5y_1.createDm(this.x5y_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.y5y_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.y5y_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.y5y_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ChannelsResourceImpl(uri, token) {
    ChannelsResourceImpl$static_init();
    AbstractResourceImpl.call(this, uri, token);
  }
  protoOf(ChannelsResourceImpl).q57 = function (channelId, $completion) {
    return (new ChannelsResourceImpl$$getChannelCOROUTINE$(this, channelId, $completion)).u8();
  };
  protoOf(ChannelsResourceImpl).getChannel = function (channelId) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.q57(channelId, $completion);
    });
  };
  protoOf(ChannelsResourceImpl).r57 = function (channelId, $completion) {
    return (new ChannelsResourceImpl$$getChannel$suspendBridgeCOROUTINE$(this, channelId, $completion)).u8();
  };
  protoOf(ChannelsResourceImpl).s57 = function (channelId) {
    return toBlocking(ChannelsResourceImpl$ChannelsResourceImpl$getChannelBlocking$slambda_0(this, channelId, null));
  };
  protoOf(ChannelsResourceImpl).t57 = function ($completion) {
    return (new ChannelsResourceImpl$$listDmChannelsCOROUTINE$(this, $completion)).u8();
  };
  protoOf(ChannelsResourceImpl).listDmChannels = function () {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.t57($completion);
    });
  };
  protoOf(ChannelsResourceImpl).u57 = function ($completion) {
    return (new ChannelsResourceImpl$$listDmChannels$suspendBridgeCOROUTINE$(this, $completion)).u8();
  };
  protoOf(ChannelsResourceImpl).v57 = function () {
    return toBlocking(ChannelsResourceImpl$ChannelsResourceImpl$listDmChannelsBlocking$slambda_0(this, null));
  };
  protoOf(ChannelsResourceImpl).w57 = function (request, $completion) {
    return (new ChannelsResourceImpl$$createDmCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(ChannelsResourceImpl).createDm = function (request) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.w57(request, $completion);
    });
  };
  protoOf(ChannelsResourceImpl).x57 = function (request, $completion) {
    return (new ChannelsResourceImpl$$createDm$suspendBridgeCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(ChannelsResourceImpl).y57 = function (request) {
    return toBlocking(ChannelsResourceImpl$ChannelsResourceImpl$createDmBlocking$slambda_0(this, request, null));
  };
  var GatewayResourceImpl$static_init_state;
  function GatewayResourceImpl$static_init() {
    var state = GatewayResourceImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(GatewayResourceImpl);
    }
    GatewayResourceImpl$static_init_state = 0;
  }
  function GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda(this$0, resultContinuation) {
    this.h5z_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.h5z_1.g5t((new HttpRequest()).o53(this.h5z_1.e5t_1 + '/gateway')).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda).z2n = function ($this$withContext, completion) {
    var i = new GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda(this.h5z_1, completion);
    i.i5z_1 = $this$withContext;
    return i;
  };
  function GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda_0(this$0, resultContinuation) {
    var i = new GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda(this$0, resultContinuation) {
    this.r5z_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda).t5z = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.t5z(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.r5z_1.j58(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda(this.r5z_1, completion);
    i.s5z_1 = $this$toBlocking;
    return i;
  };
  function GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda_0(this$0, resultContinuation) {
    var i = new GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.t5z($this$toBlocking, $completion);
    }, 1);
  }
  function GatewayResourceImpl$$getGatewayCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.c60_1 = _this__u8e3s4;
  }
  protoOf(GatewayResourceImpl$$getGatewayCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.g60_1 = this.c60_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.f60_1 = this.g60_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, GatewayResourceImpl$GatewayResourceImpl$getGateway$slambda_0(this.c60_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.e60_1 = suspendResult;
            var containsArg = this.e60_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.e60_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(GatewayResponse), arrayOf([]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.e60_1);
              this_3.json = this.e60_1.o54();
              this.d60_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.f60_1.h5t(this.e60_1);
          case 4:
            return this.d60_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function GatewayResourceImpl$$getGateway$suspendBridgeCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.p60_1 = _this__u8e3s4;
  }
  protoOf(GatewayResourceImpl$$getGateway$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.p60_1.getGateway === protoOf(GatewayResourceImpl).getGateway) {
              this.m8_1 = 2;
              suspendResult = this.p60_1.k58(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.p60_1.getGateway(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.q60_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.q60_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.q60_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function GatewayResourceImpl(uri, token) {
    GatewayResourceImpl$static_init();
    AbstractResourceImpl.call(this, uri, token);
  }
  protoOf(GatewayResourceImpl).k58 = function ($completion) {
    return (new GatewayResourceImpl$$getGatewayCOROUTINE$(this, $completion)).u8();
  };
  protoOf(GatewayResourceImpl).getGateway = function () {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.k58($completion);
    });
  };
  protoOf(GatewayResourceImpl).j58 = function ($completion) {
    return (new GatewayResourceImpl$$getGateway$suspendBridgeCOROUTINE$(this, $completion)).u8();
  };
  protoOf(GatewayResourceImpl).l58 = function () {
    return toBlocking(GatewayResourceImpl$GatewayResourceImpl$getGatewayBlocking$slambda_0(this, null));
  };
  var GuildsResourceImpl$static_init_state;
  function GuildsResourceImpl$static_init() {
    var state = GuildsResourceImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(GuildsResourceImpl);
    }
    GuildsResourceImpl$static_init_state = 0;
  }
  function GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda(this$0, $request, resultContinuation) {
    this.b61_1 = this$0;
    this.c61_1 = $request;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.b61_1.g5t(this.b61_1.i5t(this.b61_1.i5t(this.b61_1.i5t(this.b61_1.i5t((new HttpRequest()).o53(this.b61_1.e5t_1 + '/users/@me/guilds'), 'before', this.c61_1.before), 'after', this.c61_1.after), 'limit', this.c61_1.limit), 'with_counts', this.c61_1.withCounts)).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda).z2n = function ($this$withContext, completion) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda(this.b61_1, this.c61_1, completion);
    i.d61_1 = $this$withContext;
    return i;
  };
  function GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda_0(this$0, $request, resultContinuation) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda(this$0, $request, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda(this$0, $request, resultContinuation) {
    this.m61_1 = this$0;
    this.n61_1 = $request;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda).p61 = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.p61(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.m61_1.n58(this.n61_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda(this.m61_1, this.n61_1, completion);
    i.o61_1 = $this$toBlocking;
    return i;
  };
  function GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda_0(this$0, $request, resultContinuation) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda(this$0, $request, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.p61($this$toBlocking, $completion);
    }, 1);
  }
  function GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda(this$0, $guildId, resultContinuation) {
    this.y61_1 = this$0;
    this.z61_1 = $guildId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.y61_1.g5t((new HttpRequest()).o53(this.y61_1.e5t_1 + '/guilds/' + this.z61_1)).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda).z2n = function ($this$withContext, completion) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda(this.y61_1, this.z61_1, completion);
    i.a62_1 = $this$withContext;
    return i;
  };
  function GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda_0(this$0, $guildId, resultContinuation) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda(this$0, $guildId, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda(this$0, $guildId, resultContinuation) {
    this.j62_1 = this$0;
    this.k62_1 = $guildId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda).m62 = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.m62(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.j62_1.q58(this.k62_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda(this.j62_1, this.k62_1, completion);
    i.l62_1 = $this$toBlocking;
    return i;
  };
  function GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda_0(this$0, $guildId, resultContinuation) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda(this$0, $guildId, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.m62($this$toBlocking, $completion);
    }, 1);
  }
  function GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda(this$0, $guildId, resultContinuation) {
    this.v62_1 = this$0;
    this.w62_1 = $guildId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.v62_1.g5t((new HttpRequest()).o53(this.v62_1.e5t_1 + '/guilds/' + this.w62_1 + '/channels')).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda).z2n = function ($this$withContext, completion) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda(this.v62_1, this.w62_1, completion);
    i.x62_1 = $this$withContext;
    return i;
  };
  function GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda_0(this$0, $guildId, resultContinuation) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda(this$0, $guildId, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda(this$0, $guildId, resultContinuation) {
    this.g63_1 = this$0;
    this.h63_1 = $guildId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda).f5v = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.f5v(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.g63_1.t58(this.h63_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda(this.g63_1, this.h63_1, completion);
    i.i63_1 = $this$toBlocking;
    return i;
  };
  function GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda_0(this$0, $guildId, resultContinuation) {
    var i = new GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda(this$0, $guildId, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.f5v($this$toBlocking, $completion);
    }, 1);
  }
  function GuildsResourceImpl$$getCurrentUserGuildsCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r63_1 = _this__u8e3s4;
    this.s63_1 = request;
  }
  protoOf(GuildsResourceImpl$$getCurrentUserGuildsCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.w63_1 = this.r63_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.v63_1 = this.w63_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuilds$slambda_0(this.r63_1, this.s63_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.u63_1 = suspendResult;
            var containsArg = this.u63_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.u63_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(PrimitiveClasses$getInstance().sb(), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Guild), arrayOf([]), false))]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.u63_1);
              this_3.json = this.u63_1.o54();
              this.t63_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.v63_1.h5t(this.u63_1);
          case 4:
            return this.t63_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function GuildsResourceImpl$$getCurrentUserGuilds$suspendBridgeCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.f64_1 = _this__u8e3s4;
    this.g64_1 = request;
  }
  protoOf(GuildsResourceImpl$$getCurrentUserGuilds$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.f64_1.getCurrentUserGuilds === protoOf(GuildsResourceImpl).getCurrentUserGuilds) {
              this.m8_1 = 2;
              suspendResult = this.f64_1.m58(this.g64_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.f64_1.getCurrentUserGuilds(this.g64_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.h64_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.h64_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.h64_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function GuildsResourceImpl$$getGuildCOROUTINE$(_this__u8e3s4, guildId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.s64_1 = _this__u8e3s4;
    this.t64_1 = guildId;
  }
  protoOf(GuildsResourceImpl$$getGuildCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.x64_1 = this.s64_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.w64_1 = this.x64_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, GuildsResourceImpl$GuildsResourceImpl$getGuild$slambda_0(this.s64_1, this.t64_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.v64_1 = suspendResult;
            var containsArg = this.v64_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.v64_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(Guild), arrayOf([]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.v64_1);
              this_3.json = this.v64_1.o54();
              this.u64_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.w64_1.h5t(this.v64_1);
          case 4:
            return this.u64_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function GuildsResourceImpl$$getGuild$suspendBridgeCOROUTINE$(_this__u8e3s4, guildId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g65_1 = _this__u8e3s4;
    this.h65_1 = guildId;
  }
  protoOf(GuildsResourceImpl$$getGuild$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.g65_1.getGuild === protoOf(GuildsResourceImpl).getGuild) {
              this.m8_1 = 2;
              suspendResult = this.g65_1.p58(this.h65_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.g65_1.getGuild(this.h65_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.i65_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.i65_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.i65_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function GuildsResourceImpl$$listGuildChannelsCOROUTINE$(_this__u8e3s4, guildId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r65_1 = _this__u8e3s4;
    this.s65_1 = guildId;
  }
  protoOf(GuildsResourceImpl$$listGuildChannelsCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.w65_1 = this.r65_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.v65_1 = this.w65_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, GuildsResourceImpl$GuildsResourceImpl$listGuildChannels$slambda_0(this.r65_1, this.s65_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.u65_1 = suspendResult;
            var containsArg = this.u65_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.u65_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(PrimitiveClasses$getInstance().sb(), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Channel), arrayOf([]), false))]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.u65_1);
              this_3.json = this.u65_1.o54();
              this.t65_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.v65_1.h5t(this.u65_1);
          case 4:
            return this.t65_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function GuildsResourceImpl$$listGuildChannels$suspendBridgeCOROUTINE$(_this__u8e3s4, guildId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.f66_1 = _this__u8e3s4;
    this.g66_1 = guildId;
  }
  protoOf(GuildsResourceImpl$$listGuildChannels$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.f66_1.listGuildChannels === protoOf(GuildsResourceImpl).listGuildChannels) {
              this.m8_1 = 2;
              suspendResult = this.f66_1.s58(this.g66_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.f66_1.listGuildChannels(this.g66_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.h66_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.h66_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.h66_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function GuildsResourceImpl(uri, token) {
    GuildsResourceImpl$static_init();
    AbstractResourceImpl.call(this, uri, token);
  }
  protoOf(GuildsResourceImpl).m58 = function (request, $completion) {
    return (new GuildsResourceImpl$$getCurrentUserGuildsCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(GuildsResourceImpl).getCurrentUserGuilds = function (request) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.m58(request, $completion);
    });
  };
  protoOf(GuildsResourceImpl).n58 = function (request, $completion) {
    return (new GuildsResourceImpl$$getCurrentUserGuilds$suspendBridgeCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(GuildsResourceImpl).o58 = function (request) {
    return toBlocking(GuildsResourceImpl$GuildsResourceImpl$getCurrentUserGuildsBlocking$slambda_0(this, request, null));
  };
  protoOf(GuildsResourceImpl).p58 = function (guildId, $completion) {
    return (new GuildsResourceImpl$$getGuildCOROUTINE$(this, guildId, $completion)).u8();
  };
  protoOf(GuildsResourceImpl).getGuild = function (guildId) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.p58(guildId, $completion);
    });
  };
  protoOf(GuildsResourceImpl).q58 = function (guildId, $completion) {
    return (new GuildsResourceImpl$$getGuild$suspendBridgeCOROUTINE$(this, guildId, $completion)).u8();
  };
  protoOf(GuildsResourceImpl).r58 = function (guildId) {
    return toBlocking(GuildsResourceImpl$GuildsResourceImpl$getGuildBlocking$slambda_0(this, guildId, null));
  };
  protoOf(GuildsResourceImpl).s58 = function (guildId, $completion) {
    return (new GuildsResourceImpl$$listGuildChannelsCOROUTINE$(this, guildId, $completion)).u8();
  };
  protoOf(GuildsResourceImpl).listGuildChannels = function (guildId) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.s58(guildId, $completion);
    });
  };
  protoOf(GuildsResourceImpl).t58 = function (guildId, $completion) {
    return (new GuildsResourceImpl$$listGuildChannels$suspendBridgeCOROUTINE$(this, guildId, $completion)).u8();
  };
  protoOf(GuildsResourceImpl).u58 = function (guildId) {
    return toBlocking(GuildsResourceImpl$GuildsResourceImpl$listGuildChannelsBlocking$slambda_0(this, guildId, null));
  };
  var MessagesResourceImpl$CreateMessageBody$Companion$instance;
  function MessagesResourceImpl$CreateMessageBody$Companion$getInstance() {
    MessagesResourceImpl$CreateMessageBody$static_init();
    return MessagesResourceImpl$CreateMessageBody$Companion$instance;
  }
  function MessagesResourceImpl$CreateMessageBody$Companion$MessagesResourceImpl$CreateMessageBody$Companion$$childSerializers$_anonymous__izcxki() {
    return new ReferenceArraySerializer(getKClass(MessagesResourceImpl$AttachmentBody), MessagesResourceImpl$AttachmentBody$$serializer$getInstance());
  }
  var MessagesResourceImpl$CreateMessageBody$$serializer$instance;
  function MessagesResourceImpl$CreateMessageBody$$serializer$getInstance() {
    if (MessagesResourceImpl$CreateMessageBody$$serializer$instance == null)
      new MessagesResourceImpl$CreateMessageBody$$serializer();
    return MessagesResourceImpl$CreateMessageBody$$serializer$instance;
  }
  var MessagesResourceImpl$CreateMessageBody$static_init_state;
  function MessagesResourceImpl$CreateMessageBody$static_init() {
    var state = MessagesResourceImpl$CreateMessageBody$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(MessagesResourceImpl$CreateMessageBody);
    }
    MessagesResourceImpl$CreateMessageBody$static_init_state = 0;
    try {
      if (MessagesResourceImpl$CreateMessageBody$Companion$instance == null)
        new MessagesResourceImpl$CreateMessageBody$Companion();
    } catch ($p) {
      var reason = $p;
      MessagesResourceImpl$CreateMessageBody$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function MessagesResourceImpl$CreateMessageBody$Companion() {
    MessagesResourceImpl$CreateMessageBody$Companion$instance = this;
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    this.i66_1 = [null, null, null, lazy(tmp, MessagesResourceImpl$CreateMessageBody$Companion$MessagesResourceImpl$CreateMessageBody$Companion$$childSerializers$_anonymous__izcxki)];
  }
  function MessagesResourceImpl$CreateMessageBody$$serializer() {
    MessagesResourceImpl$CreateMessageBody$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.internal.api.MessagesResourceImpl.CreateMessageBody', this, 4);
    tmp0_serialDesc.oy('content', false);
    tmp0_serialDesc.oy('tts', false);
    tmp0_serialDesc.oy('messageReference', false);
    tmp0_serialDesc.oy('attachments', false);
    this.j66_1 = tmp0_serialDesc;
  }
  protoOf(MessagesResourceImpl$CreateMessageBody$$serializer).k66 = function (encoder, value) {
    var tmp0_desc = this.j66_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    var tmp2_cached = MessagesResourceImpl$CreateMessageBody$Companion$getInstance().i66_1;
    tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.l66_1);
    tmp1_output.ys(tmp0_desc, 1, BooleanSerializer$getInstance(), value.m66_1);
    tmp1_output.ys(tmp0_desc, 2, MessagesResourceImpl$MessageReferenceBody$$serializer$getInstance(), value.n66_1);
    tmp1_output.ys(tmp0_desc, 3, tmp2_cached[3].n1(), value.o66_1);
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(MessagesResourceImpl$CreateMessageBody$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.k66(encoder, tmp instanceof MessagesResourceImpl$CreateMessageBody ? tmp : THROW_CCE());
  };
  protoOf(MessagesResourceImpl$CreateMessageBody$$serializer).fo = function (decoder) {
    var tmp0_desc = this.j66_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_input = decoder.fr(tmp0_desc);
    var tmp9_cached = MessagesResourceImpl$CreateMessageBody$Companion$getInstance().i66_1;
    if (tmp8_input.vr()) {
      tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, BooleanSerializer$getInstance(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, MessagesResourceImpl$MessageReferenceBody$$serializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, tmp9_cached[3].n1(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.tr(tmp0_desc, 1, BooleanSerializer$getInstance(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.tr(tmp0_desc, 2, MessagesResourceImpl$MessageReferenceBody$$serializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.tr(tmp0_desc, 3, tmp9_cached[3].n1(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.gr(tmp0_desc);
    return MessagesResourceImpl$CreateMessageBody$CreateMessageBody_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf(MessagesResourceImpl$CreateMessageBody$$serializer).do = function () {
    return this.j66_1;
  };
  protoOf(MessagesResourceImpl$CreateMessageBody$$serializer).dz = function () {
    var tmp0_cached = MessagesResourceImpl$CreateMessageBody$Companion$getInstance().i66_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance()), get_nullable(BooleanSerializer$getInstance()), get_nullable(MessagesResourceImpl$MessageReferenceBody$$serializer$getInstance()), get_nullable(tmp0_cached[3].n1())];
  };
  function MessagesResourceImpl$CreateMessageBody$CreateMessageBody_init_$Init$(seen0, content, tts, messageReference, attachments, serializationConstructorMarker, $this) {
    MessagesResourceImpl$CreateMessageBody$static_init();
    if (!(15 === (15 & seen0))) {
      throwMissingFieldException(seen0, 15, MessagesResourceImpl$CreateMessageBody$$serializer$getInstance().j66_1);
    }
    $this.l66_1 = content;
    $this.m66_1 = tts;
    $this.n66_1 = messageReference;
    $this.o66_1 = attachments;
    return $this;
  }
  function MessagesResourceImpl$CreateMessageBody$CreateMessageBody_init_$Create$(seen0, content, tts, messageReference, attachments, serializationConstructorMarker) {
    return MessagesResourceImpl$CreateMessageBody$CreateMessageBody_init_$Init$(seen0, content, tts, messageReference, attachments, serializationConstructorMarker, objectCreate(protoOf(MessagesResourceImpl$CreateMessageBody)));
  }
  var MessagesResourceImpl$MessageReferenceBody$Companion$instance;
  var MessagesResourceImpl$MessageReferenceBody$$serializer$instance;
  function MessagesResourceImpl$MessageReferenceBody$$serializer$getInstance() {
    if (MessagesResourceImpl$MessageReferenceBody$$serializer$instance == null)
      new MessagesResourceImpl$MessageReferenceBody$$serializer();
    return MessagesResourceImpl$MessageReferenceBody$$serializer$instance;
  }
  function MessagesResourceImpl$MessageReferenceBody$Companion() {
  }
  function MessagesResourceImpl$MessageReferenceBody$$serializer() {
    MessagesResourceImpl$MessageReferenceBody$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.internal.api.MessagesResourceImpl.MessageReferenceBody', this, 1);
    tmp0_serialDesc.oy('messageId', false);
    this.p66_1 = tmp0_serialDesc;
  }
  protoOf(MessagesResourceImpl$MessageReferenceBody$$serializer).q66 = function (encoder, value) {
    var tmp0_desc = this.p66_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    tmp1_output.us(tmp0_desc, 0, value.r66_1);
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(MessagesResourceImpl$MessageReferenceBody$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.q66(encoder, tmp instanceof MessagesResourceImpl$MessageReferenceBody ? tmp : THROW_CCE());
  };
  protoOf(MessagesResourceImpl$MessageReferenceBody$$serializer).fo = function (decoder) {
    var tmp0_desc = this.p66_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_input = decoder.fr(tmp0_desc);
    if (tmp5_input.vr()) {
      tmp4_local0 = tmp5_input.pr(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp5_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp5_input.pr(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp5_input.gr(tmp0_desc);
    return MessagesResourceImpl$MessageReferenceBody$MessageReferenceBody_init_$Create$(tmp3_bitMask0, tmp4_local0, null);
  };
  protoOf(MessagesResourceImpl$MessageReferenceBody$$serializer).do = function () {
    return this.p66_1;
  };
  protoOf(MessagesResourceImpl$MessageReferenceBody$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [StringSerializer$getInstance()];
  };
  function MessagesResourceImpl$MessageReferenceBody$MessageReferenceBody_init_$Init$(seen0, messageId, serializationConstructorMarker, $this) {
    if (!(1 === (1 & seen0))) {
      throwMissingFieldException(seen0, 1, MessagesResourceImpl$MessageReferenceBody$$serializer$getInstance().p66_1);
    }
    $this.r66_1 = messageId;
    return $this;
  }
  function MessagesResourceImpl$MessageReferenceBody$MessageReferenceBody_init_$Create$(seen0, messageId, serializationConstructorMarker) {
    return MessagesResourceImpl$MessageReferenceBody$MessageReferenceBody_init_$Init$(seen0, messageId, serializationConstructorMarker, objectCreate(protoOf(MessagesResourceImpl$MessageReferenceBody)));
  }
  var MessagesResourceImpl$AttachmentBody$Companion$instance;
  var MessagesResourceImpl$AttachmentBody$$serializer$instance;
  function MessagesResourceImpl$AttachmentBody$$serializer$getInstance() {
    if (MessagesResourceImpl$AttachmentBody$$serializer$instance == null)
      new MessagesResourceImpl$AttachmentBody$$serializer();
    return MessagesResourceImpl$AttachmentBody$$serializer$instance;
  }
  function MessagesResourceImpl$AttachmentBody$Companion() {
  }
  function MessagesResourceImpl$AttachmentBody$$serializer() {
    MessagesResourceImpl$AttachmentBody$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.internal.api.MessagesResourceImpl.AttachmentBody', this, 3);
    tmp0_serialDesc.oy('id', false);
    tmp0_serialDesc.oy('filename', false);
    tmp0_serialDesc.oy('description', false);
    this.s66_1 = tmp0_serialDesc;
  }
  protoOf(MessagesResourceImpl$AttachmentBody$$serializer).t66 = function (encoder, value) {
    var tmp0_desc = this.s66_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    tmp1_output.ps(tmp0_desc, 0, value.u66_1);
    tmp1_output.us(tmp0_desc, 1, value.v66_1);
    tmp1_output.ys(tmp0_desc, 2, StringSerializer$getInstance(), value.w66_1);
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(MessagesResourceImpl$AttachmentBody$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t66(encoder, tmp instanceof MessagesResourceImpl$AttachmentBody ? tmp : THROW_CCE());
  };
  protoOf(MessagesResourceImpl$AttachmentBody$$serializer).fo = function (decoder) {
    var tmp0_desc = this.s66_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = 0;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_input = decoder.fr(tmp0_desc);
    if (tmp7_input.vr()) {
      tmp4_local0 = tmp7_input.kr(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp7_input.pr(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp7_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp7_input.kr(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp7_input.pr(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp7_input.tr(tmp0_desc, 2, StringSerializer$getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp7_input.gr(tmp0_desc);
    return MessagesResourceImpl$AttachmentBody$AttachmentBody_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, null);
  };
  protoOf(MessagesResourceImpl$AttachmentBody$$serializer).do = function () {
    return this.s66_1;
  };
  protoOf(MessagesResourceImpl$AttachmentBody$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [IntSerializer$getInstance(), StringSerializer$getInstance(), get_nullable(StringSerializer$getInstance())];
  };
  function MessagesResourceImpl$AttachmentBody$AttachmentBody_init_$Init$(seen0, id, filename, description, serializationConstructorMarker, $this) {
    if (!(7 === (7 & seen0))) {
      throwMissingFieldException(seen0, 7, MessagesResourceImpl$AttachmentBody$$serializer$getInstance().s66_1);
    }
    $this.u66_1 = id;
    $this.v66_1 = filename;
    $this.w66_1 = description;
    return $this;
  }
  function MessagesResourceImpl$AttachmentBody$AttachmentBody_init_$Create$(seen0, id, filename, description, serializationConstructorMarker) {
    return MessagesResourceImpl$AttachmentBody$AttachmentBody_init_$Init$(seen0, id, filename, description, serializationConstructorMarker, objectCreate(protoOf(MessagesResourceImpl$AttachmentBody)));
  }
  var MessagesResourceImpl$EditMessageBody$Companion$instance;
  var MessagesResourceImpl$EditMessageBody$$serializer$instance;
  function MessagesResourceImpl$EditMessageBody$$serializer$getInstance() {
    if (MessagesResourceImpl$EditMessageBody$$serializer$instance == null)
      new MessagesResourceImpl$EditMessageBody$$serializer();
    return MessagesResourceImpl$EditMessageBody$$serializer$instance;
  }
  function MessagesResourceImpl$EditMessageBody$Companion() {
  }
  function MessagesResourceImpl$EditMessageBody$$serializer() {
    MessagesResourceImpl$EditMessageBody$$serializer$instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('work.socialhub.kdiscord.internal.api.MessagesResourceImpl.EditMessageBody', this, 1);
    tmp0_serialDesc.oy('content', false);
    this.x66_1 = tmp0_serialDesc;
  }
  protoOf(MessagesResourceImpl$EditMessageBody$$serializer).y66 = function (encoder, value) {
    var tmp0_desc = this.x66_1;
    var tmp1_output = encoder.fr(tmp0_desc);
    tmp1_output.ys(tmp0_desc, 0, StringSerializer$getInstance(), value.z66_1);
    tmp1_output.gr(tmp0_desc);
  };
  protoOf(MessagesResourceImpl$EditMessageBody$$serializer).eo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.y66(encoder, tmp instanceof MessagesResourceImpl$EditMessageBody ? tmp : THROW_CCE());
  };
  protoOf(MessagesResourceImpl$EditMessageBody$$serializer).fo = function (decoder) {
    var tmp0_desc = this.x66_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = null;
    var tmp5_input = decoder.fr(tmp0_desc);
    if (tmp5_input.vr()) {
      tmp4_local0 = tmp5_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp5_input.wr(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp5_input.tr(tmp0_desc, 0, StringSerializer$getInstance(), tmp4_local0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          default:
            throw UnknownFieldException$UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp5_input.gr(tmp0_desc);
    return MessagesResourceImpl$EditMessageBody$EditMessageBody_init_$Create$(tmp3_bitMask0, tmp4_local0, null);
  };
  protoOf(MessagesResourceImpl$EditMessageBody$$serializer).do = function () {
    return this.x66_1;
  };
  protoOf(MessagesResourceImpl$EditMessageBody$$serializer).dz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [get_nullable(StringSerializer$getInstance())];
  };
  function MessagesResourceImpl$EditMessageBody$EditMessageBody_init_$Init$(seen0, content, serializationConstructorMarker, $this) {
    if (!(1 === (1 & seen0))) {
      throwMissingFieldException(seen0, 1, MessagesResourceImpl$EditMessageBody$$serializer$getInstance().x66_1);
    }
    $this.z66_1 = content;
    return $this;
  }
  function MessagesResourceImpl$EditMessageBody$EditMessageBody_init_$Create$(seen0, content, serializationConstructorMarker) {
    return MessagesResourceImpl$EditMessageBody$EditMessageBody_init_$Init$(seen0, content, serializationConstructorMarker, objectCreate(protoOf(MessagesResourceImpl$EditMessageBody)));
  }
  var MessagesResourceImpl$static_init_state;
  function MessagesResourceImpl$static_init() {
    var state = MessagesResourceImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(MessagesResourceImpl);
    }
    MessagesResourceImpl$static_init_state = 0;
  }
  function MessagesResourceImpl$CreateMessageBody(content, tts, messageReference, attachments) {
    MessagesResourceImpl$CreateMessageBody$Companion$getInstance();
    MessagesResourceImpl$CreateMessageBody$static_init();
    this.l66_1 = content;
    this.m66_1 = tts;
    this.n66_1 = messageReference;
    this.o66_1 = attachments;
  }
  function MessagesResourceImpl$MessageReferenceBody(messageId) {
    this.r66_1 = messageId;
  }
  function MessagesResourceImpl$AttachmentBody(id, filename, description) {
    this.u66_1 = id;
    this.v66_1 = filename;
    this.w66_1 = description;
  }
  function MessagesResourceImpl$EditMessageBody(content) {
    this.z66_1 = content;
  }
  function MessagesResourceImpl$MessagesResourceImpl$list$slambda(this$0, $request, resultContinuation) {
    this.i67_1 = this$0;
    this.j67_1 = $request;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$list$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$list$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$list$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.i67_1.g5t(this.i67_1.i5t(this.i67_1.i5t(this.i67_1.i5t(this.i67_1.i5t((new HttpRequest()).o53(this.i67_1.e5t_1 + '/channels/' + this.j67_1.channelId + '/messages'), 'limit', this.j67_1.limit), 'around', this.j67_1.around), 'before', this.j67_1.before), 'after', this.j67_1.after)).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$list$slambda).z2n = function ($this$withContext, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$list$slambda(this.i67_1, this.j67_1, completion);
    i.k67_1 = $this$withContext;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$list$slambda_0(this$0, $request, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$list$slambda(this$0, $request, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda(this$0, $request, resultContinuation) {
    this.t67_1 = this$0;
    this.u67_1 = $request;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda).w67 = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.w67(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.t67_1.w58(this.u67_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda(this.t67_1, this.u67_1, completion);
    i.v67_1 = $this$toBlocking;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda_0(this$0, $request, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda(this$0, $request, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.w67($this$toBlocking, $completion);
    }, 1);
  }
  function MessagesResourceImpl$MessagesResourceImpl$get$slambda(this$0, $channelId, $messageId, resultContinuation) {
    this.f68_1 = this$0;
    this.g68_1 = $channelId;
    this.h68_1 = $messageId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$get$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$get$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$get$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.f68_1.g5t((new HttpRequest()).o53(this.f68_1.e5t_1 + '/channels/' + this.g68_1 + '/messages/' + this.h68_1)).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$get$slambda).z2n = function ($this$withContext, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$get$slambda(this.f68_1, this.g68_1, this.h68_1, completion);
    i.i68_1 = $this$withContext;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$get$slambda_0(this$0, $channelId, $messageId, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$get$slambda(this$0, $channelId, $messageId, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda(this$0, $channelId, $messageId, resultContinuation) {
    this.r68_1 = this$0;
    this.s68_1 = $channelId;
    this.t68_1 = $messageId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda).v68 = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.v68(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.r68_1.z58(this.s68_1, this.t68_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda(this.r68_1, this.s68_1, this.t68_1, completion);
    i.u68_1 = $this$toBlocking;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda_0(this$0, $channelId, $messageId, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda(this$0, $channelId, $messageId, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.v68($this$toBlocking, $completion);
    }, 1);
  }
  function MessagesResourceImpl$MessagesResourceImpl$create$slambda($request, this$0, resultContinuation) {
    this.e69_1 = $request;
    this.f69_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$create$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$create$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$create$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            var files = this.e69_1.files;
            var tmp_0;
            if (files == null) {
              tmp_0 = null;
            } else {
              var destination = ArrayList$ArrayList_init_$Create$(files.length);
              var index = 0;
              var inductionVariable = 0;
              var last = files.length;
              while (inductionVariable < last) {
                var item = files[inductionVariable];
                inductionVariable = inductionVariable + 1 | 0;
                var _unary__edvuaz = index;
                index = _unary__edvuaz + 1 | 0;
                destination.c1(new MessagesResourceImpl$AttachmentBody(_unary__edvuaz, item.filename, item.description));
              }
              tmp_0 = destination;
            }

            var tmp1_safe_receiver = tmp_0;
            var tmp_1;
            if (tmp1_safe_receiver == null) {
              tmp_1 = null;
            } else {
              tmp_1 = copyToArray(tmp1_safe_receiver);
            }

            var attachments = tmp_1;
            var tmp_2 = this.e69_1.content;
            var tmp_3 = this.e69_1.tts;
            var tmp2_safe_receiver = this.e69_1.replyMessageId;
            var tmp_4;
            if (tmp2_safe_receiver == null) {
              tmp_4 = null;
            } else {
              tmp_4 = new MessagesResourceImpl$MessageReferenceBody(tmp2_safe_receiver);
            }

            var body = new MessagesResourceImpl$CreateMessageBody(tmp_2, tmp_3, tmp_4, attachments);
            var http = this.f69_1.g5t((new HttpRequest()).o53(this.f69_1.e5t_1 + '/channels/' + this.e69_1.channelId + '/messages')).p53(MediaType$getInstance().y5t_1);
            var tmp_5;
            if (files == null) {
              tmp_5 = true;
            } else {
              tmp_5 = files.length === 0;
            }

            if (tmp_5) {
              this.m8_1 = 2;
              var this_0 = InternalUtility$getInstance().c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(MessagesResourceImpl$CreateMessageBody), arrayOf([]), false));
              suspendResult = http.x51(this_0.c19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), body)).u53(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              var this_3 = InternalUtility$getInstance().c5t_1;
              var this_4 = this_3.ur();
              var this_5 = serializer(this_4, createKType(getKClass(MessagesResourceImpl$CreateMessageBody), arrayOf([]), false));
              http.s53('payload_json', this_3.c19(isInterface(this_5, KSerializer) ? this_5 : THROW_CCE(), body));
              var index_0 = 0;
              var inductionVariable_0 = 0;
              var last_0 = files.length;
              while (inductionVariable_0 < last_0) {
                var item_0 = files[inductionVariable_0];
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                var _unary__edvuaz_0 = index_0;
                index_0 = _unary__edvuaz_0 + 1 | 0;
                http.w51('files[' + _unary__edvuaz_0 + ']', item_0.filename, item_0.bytes);
              }
              this.m8_1 = 1;
              suspendResult = http.u53(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.h69_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.h69_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.h69_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$create$slambda).z2n = function ($this$withContext, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$create$slambda(this.e69_1, this.f69_1, completion);
    i.g69_1 = $this$withContext;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$create$slambda_0($request, this$0, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$create$slambda($request, this$0, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda(this$0, $request, resultContinuation) {
    this.q69_1 = this$0;
    this.r69_1 = $request;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda).v68 = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.v68(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.q69_1.c59(this.r69_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda(this.q69_1, this.r69_1, completion);
    i.s69_1 = $this$toBlocking;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda_0(this$0, $request, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda(this$0, $request, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.v68($this$toBlocking, $completion);
    }, 1);
  }
  function MessagesResourceImpl$MessagesResourceImpl$edit$slambda(this$0, $request, resultContinuation) {
    this.b6a_1 = this$0;
    this.c6a_1 = $request;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$edit$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$edit$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$edit$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            var tmp_0 = this.b6a_1.g5t((new HttpRequest()).o53(this.b6a_1.e5t_1 + '/channels/' + this.c6a_1.channelId + '/messages/' + this.c6a_1.messageId)).p53(MediaType$getInstance().y5t_1);
            var tmp0 = InternalUtility$getInstance();
            var obj = new MessagesResourceImpl$EditMessageBody(this.c6a_1.content);
            var this_0 = tmp0.c5t_1;
            var this_1 = this_0.ur();
            var this_2 = serializer(this_1, createKType(getKClass(MessagesResourceImpl$EditMessageBody), arrayOf([]), false));
            suspendResult = tmp_0.x51(this_0.c19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj)).x53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$edit$slambda).z2n = function ($this$withContext, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$edit$slambda(this.b6a_1, this.c6a_1, completion);
    i.d6a_1 = $this$withContext;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$edit$slambda_0(this$0, $request, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$edit$slambda(this$0, $request, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda(this$0, $request, resultContinuation) {
    this.m6a_1 = this$0;
    this.n6a_1 = $request;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda).v68 = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.v68(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.m6a_1.f59(this.n6a_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda(this.m6a_1, this.n6a_1, completion);
    i.o6a_1 = $this$toBlocking;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda_0(this$0, $request, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda(this$0, $request, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.v68($this$toBlocking, $completion);
    }, 1);
  }
  function MessagesResourceImpl$MessagesResourceImpl$delete$slambda(this$0, $channelId, $messageId, resultContinuation) {
    this.x6a_1 = this$0;
    this.y6a_1 = $channelId;
    this.z6a_1 = $messageId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$delete$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$delete$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$delete$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.x6a_1.g5t((new HttpRequest()).o53(this.x6a_1.e5t_1 + '/channels/' + this.y6a_1 + '/messages/' + this.z6a_1)).p53(MediaType$getInstance().y5t_1).w53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$delete$slambda).z2n = function ($this$withContext, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$delete$slambda(this.x6a_1, this.y6a_1, this.z6a_1, completion);
    i.a6b_1 = $this$withContext;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$delete$slambda_0(this$0, $channelId, $messageId, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$delete$slambda(this$0, $channelId, $messageId, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda(this$0, $channelId, $messageId, resultContinuation) {
    this.j6b_1 = this$0;
    this.k6b_1 = $channelId;
    this.l6b_1 = $messageId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda).n6b = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.n6b(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.j6b_1.i59(this.k6b_1, this.l6b_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda(this.j6b_1, this.k6b_1, this.l6b_1, completion);
    i.m6b_1 = $this$toBlocking;
    return i;
  };
  function MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda_0(this$0, $channelId, $messageId, resultContinuation) {
    var i = new MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda(this$0, $channelId, $messageId, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.n6b($this$toBlocking, $completion);
    }, 1);
  }
  function MessagesResourceImpl$$listCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w6b_1 = _this__u8e3s4;
    this.x6b_1 = request;
  }
  protoOf(MessagesResourceImpl$$listCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.b6c_1 = this.w6b_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.a6c_1 = this.b6c_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, MessagesResourceImpl$MessagesResourceImpl$list$slambda_0(this.w6b_1, this.x6b_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.z6b_1 = suspendResult;
            var containsArg = this.z6b_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.z6b_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(PrimitiveClasses$getInstance().sb(), arrayOf([createInvariantKTypeProjection(createKType(getKClass(Message), arrayOf([]), false))]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.z6b_1);
              this_3.json = this.z6b_1.o54();
              this.y6b_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.a6c_1.h5t(this.z6b_1);
          case 4:
            return this.y6b_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function MessagesResourceImpl$$list$suspendBridgeCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k6c_1 = _this__u8e3s4;
    this.l6c_1 = request;
  }
  protoOf(MessagesResourceImpl$$list$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.k6c_1.list === protoOf(MessagesResourceImpl).list) {
              this.m8_1 = 2;
              suspendResult = this.k6c_1.v58(this.l6c_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.k6c_1.list(this.l6c_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.m6c_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.m6c_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.m6c_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function MessagesResourceImpl$$getCOROUTINE$(_this__u8e3s4, channelId, messageId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.x6c_1 = _this__u8e3s4;
    this.y6c_1 = channelId;
    this.z6c_1 = messageId;
  }
  protoOf(MessagesResourceImpl$$getCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.d6d_1 = this.x6c_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.c6d_1 = this.d6d_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, MessagesResourceImpl$MessagesResourceImpl$get$slambda_0(this.x6c_1, this.y6c_1, this.z6c_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.b6d_1 = suspendResult;
            var containsArg = this.b6d_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.b6d_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(Message), arrayOf([]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.b6d_1);
              this_3.json = this.b6d_1.o54();
              this.a6d_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.c6d_1.h5t(this.b6d_1);
          case 4:
            return this.a6d_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function MessagesResourceImpl$$get$suspendBridgeCOROUTINE$(_this__u8e3s4, channelId, messageId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m6d_1 = _this__u8e3s4;
    this.n6d_1 = channelId;
    this.o6d_1 = messageId;
  }
  protoOf(MessagesResourceImpl$$get$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.m6d_1.get === protoOf(MessagesResourceImpl).get) {
              this.m8_1 = 2;
              suspendResult = this.m6d_1.y58(this.n6d_1, this.o6d_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.m6d_1.get(this.n6d_1, this.o6d_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.p6d_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.p6d_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.p6d_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function MessagesResourceImpl$$createCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y6d_1 = _this__u8e3s4;
    this.z6d_1 = request;
  }
  protoOf(MessagesResourceImpl$$createCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.d6e_1 = this.y6d_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.c6e_1 = this.d6e_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, MessagesResourceImpl$MessagesResourceImpl$create$slambda_0(this.z6d_1, this.y6d_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.b6e_1 = suspendResult;
            var containsArg = this.b6e_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.b6e_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(Message), arrayOf([]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.b6e_1);
              this_3.json = this.b6e_1.o54();
              this.a6e_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.c6e_1.h5t(this.b6e_1);
          case 4:
            return this.a6e_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function MessagesResourceImpl$$create$suspendBridgeCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m6e_1 = _this__u8e3s4;
    this.n6e_1 = request;
  }
  protoOf(MessagesResourceImpl$$create$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.m6e_1.create === protoOf(MessagesResourceImpl).create) {
              this.m8_1 = 2;
              suspendResult = this.m6e_1.b59(this.n6e_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.m6e_1.create(this.n6e_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.o6e_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.o6e_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.o6e_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function MessagesResourceImpl$$editCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.x6e_1 = _this__u8e3s4;
    this.y6e_1 = request;
  }
  protoOf(MessagesResourceImpl$$editCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.c6f_1 = this.x6e_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.b6f_1 = this.c6f_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, MessagesResourceImpl$MessagesResourceImpl$edit$slambda_0(this.x6e_1, this.y6e_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.a6f_1 = suspendResult;
            var containsArg = this.a6f_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.a6f_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(Message), arrayOf([]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.a6f_1);
              this_3.json = this.a6f_1.o54();
              this.z6e_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.b6f_1.h5t(this.a6f_1);
          case 4:
            return this.z6e_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function MessagesResourceImpl$$edit$suspendBridgeCOROUTINE$(_this__u8e3s4, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l6f_1 = _this__u8e3s4;
    this.m6f_1 = request;
  }
  protoOf(MessagesResourceImpl$$edit$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.l6f_1.edit === protoOf(MessagesResourceImpl).edit) {
              this.m8_1 = 2;
              suspendResult = this.l6f_1.e59(this.m6f_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.l6f_1.edit(this.m6f_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.n6f_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.n6f_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.n6f_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function MessagesResourceImpl$$deleteCOROUTINE$(_this__u8e3s4, channelId, messageId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w6f_1 = _this__u8e3s4;
    this.x6f_1 = channelId;
    this.y6f_1 = messageId;
  }
  protoOf(MessagesResourceImpl$$deleteCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.c6g_1 = this.w6f_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.b6g_1 = this.c6g_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, MessagesResourceImpl$MessagesResourceImpl$delete$slambda_0(this.w6f_1, this.x6f_1, this.y6f_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.a6g_1 = suspendResult;
            var containsArg = this.a6g_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var this_0 = new ResponseUnit();
              this_0.limit = RateLimit$Companion$instance.of(this.a6g_1);
              this.z6f_1 = this_0;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.b6g_1.h5t(this.a6g_1);
          case 4:
            return this.z6f_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function MessagesResourceImpl$$delete$suspendBridgeCOROUTINE$(_this__u8e3s4, channelId, messageId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l6g_1 = _this__u8e3s4;
    this.m6g_1 = channelId;
    this.n6g_1 = messageId;
  }
  protoOf(MessagesResourceImpl$$delete$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.l6g_1.delete === protoOf(MessagesResourceImpl).delete) {
              this.m8_1 = 2;
              suspendResult = this.l6g_1.h59(this.m6g_1, this.n6g_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.l6g_1.delete(this.m6g_1, this.n6g_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.o6g_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.o6g_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.o6g_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function MessagesResourceImpl(uri, token) {
    MessagesResourceImpl$static_init();
    AbstractResourceImpl.call(this, uri, token);
  }
  protoOf(MessagesResourceImpl).v58 = function (request, $completion) {
    return (new MessagesResourceImpl$$listCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).list = function (request) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.v58(request, $completion);
    });
  };
  protoOf(MessagesResourceImpl).w58 = function (request, $completion) {
    return (new MessagesResourceImpl$$list$suspendBridgeCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).x58 = function (request) {
    return toBlocking(MessagesResourceImpl$MessagesResourceImpl$listBlocking$slambda_0(this, request, null));
  };
  protoOf(MessagesResourceImpl).y58 = function (channelId, messageId, $completion) {
    return (new MessagesResourceImpl$$getCOROUTINE$(this, channelId, messageId, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).get = function (channelId, messageId) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.y58(channelId, messageId, $completion);
    });
  };
  protoOf(MessagesResourceImpl).z58 = function (channelId, messageId, $completion) {
    return (new MessagesResourceImpl$$get$suspendBridgeCOROUTINE$(this, channelId, messageId, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).a59 = function (channelId, messageId) {
    return toBlocking(MessagesResourceImpl$MessagesResourceImpl$getBlocking$slambda_0(this, channelId, messageId, null));
  };
  protoOf(MessagesResourceImpl).b59 = function (request, $completion) {
    return (new MessagesResourceImpl$$createCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).create = function (request) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.b59(request, $completion);
    });
  };
  protoOf(MessagesResourceImpl).c59 = function (request, $completion) {
    return (new MessagesResourceImpl$$create$suspendBridgeCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).d59 = function (request) {
    return toBlocking(MessagesResourceImpl$MessagesResourceImpl$createBlocking$slambda_0(this, request, null));
  };
  protoOf(MessagesResourceImpl).e59 = function (request, $completion) {
    return (new MessagesResourceImpl$$editCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).edit = function (request) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.e59(request, $completion);
    });
  };
  protoOf(MessagesResourceImpl).f59 = function (request, $completion) {
    return (new MessagesResourceImpl$$edit$suspendBridgeCOROUTINE$(this, request, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).g59 = function (request) {
    return toBlocking(MessagesResourceImpl$MessagesResourceImpl$editBlocking$slambda_0(this, request, null));
  };
  protoOf(MessagesResourceImpl).h59 = function (channelId, messageId, $completion) {
    return (new MessagesResourceImpl$$deleteCOROUTINE$(this, channelId, messageId, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).delete = function (channelId, messageId) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.h59(channelId, messageId, $completion);
    });
  };
  protoOf(MessagesResourceImpl).i59 = function (channelId, messageId, $completion) {
    return (new MessagesResourceImpl$$delete$suspendBridgeCOROUTINE$(this, channelId, messageId, $completion)).u8();
  };
  protoOf(MessagesResourceImpl).j59 = function (channelId, messageId) {
    return toBlocking(MessagesResourceImpl$MessagesResourceImpl$deleteBlocking$slambda_0(this, channelId, messageId, null));
  };
  var ReactionsResourceImpl$static_init_state;
  function ReactionsResourceImpl$static_init() {
    var state = ReactionsResourceImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ReactionsResourceImpl);
    }
    ReactionsResourceImpl$static_init_state = 0;
  }
  function ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    this.x6g_1 = this$0;
    this.y6g_1 = $channelId;
    this.z6g_1 = $messageId;
    this.a6h_1 = $emoji;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.x6g_1.g5t((new HttpRequest()).o53(this.x6g_1.e5t_1 + '/channels/' + this.y6g_1 + '/messages/' + this.z6g_1 + '/reactions/' + encodeURLPathPart(this.a6h_1) + '/@me')).p53(MediaType$getInstance().y5t_1).v53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda).z2n = function ($this$withContext, completion) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda(this.x6g_1, this.y6g_1, this.z6g_1, this.a6h_1, completion);
    i.b6h_1 = $this$withContext;
    return i;
  };
  function ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda_0(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    this.k6h_1 = this$0;
    this.l6h_1 = $channelId;
    this.m6h_1 = $messageId;
    this.n6h_1 = $emoji;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda).n6b = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.n6b(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.k6h_1.l59(this.l6h_1, this.m6h_1, this.n6h_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda(this.k6h_1, this.l6h_1, this.m6h_1, this.n6h_1, completion);
    i.o6h_1 = $this$toBlocking;
    return i;
  };
  function ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda_0(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.n6b($this$toBlocking, $completion);
    }, 1);
  }
  function ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    this.x6h_1 = this$0;
    this.y6h_1 = $channelId;
    this.z6h_1 = $messageId;
    this.a6i_1 = $emoji;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.x6h_1.g5t((new HttpRequest()).o53(this.x6h_1.e5t_1 + '/channels/' + this.y6h_1 + '/messages/' + this.z6h_1 + '/reactions/' + encodeURLPathPart(this.a6i_1) + '/@me')).p53(MediaType$getInstance().y5t_1).w53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda).z2n = function ($this$withContext, completion) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda(this.x6h_1, this.y6h_1, this.z6h_1, this.a6i_1, completion);
    i.b6i_1 = $this$withContext;
    return i;
  };
  function ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda_0(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    this.k6i_1 = this$0;
    this.l6i_1 = $channelId;
    this.m6i_1 = $messageId;
    this.n6i_1 = $emoji;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda).n6b = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.n6b(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.k6i_1.o59(this.l6i_1, this.m6i_1, this.n6i_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda(this.k6i_1, this.l6i_1, this.m6i_1, this.n6i_1, completion);
    i.o6i_1 = $this$toBlocking;
    return i;
  };
  function ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda_0(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.n6b($this$toBlocking, $completion);
    }, 1);
  }
  function ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    this.x6i_1 = this$0;
    this.y6i_1 = $channelId;
    this.z6i_1 = $messageId;
    this.a6j_1 = $emoji;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.x6i_1.g5t((new HttpRequest()).o53(this.x6i_1.e5t_1 + '/channels/' + this.y6i_1 + '/messages/' + this.z6i_1 + '/reactions/' + encodeURLPathPart(this.a6j_1))).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda).z2n = function ($this$withContext, completion) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda(this.x6i_1, this.y6i_1, this.z6i_1, this.a6j_1, completion);
    i.b6j_1 = $this$withContext;
    return i;
  };
  function ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda_0(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    this.k6j_1 = this$0;
    this.l6j_1 = $channelId;
    this.m6j_1 = $messageId;
    this.n6j_1 = $emoji;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda).p6j = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.p6j(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.k6j_1.r59(this.l6j_1, this.m6j_1, this.n6j_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda(this.k6j_1, this.l6j_1, this.m6j_1, this.n6j_1, completion);
    i.o6j_1 = $this$toBlocking;
    return i;
  };
  function ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda_0(this$0, $channelId, $messageId, $emoji, resultContinuation) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda(this$0, $channelId, $messageId, $emoji, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.p6j($this$toBlocking, $completion);
    }, 1);
  }
  function ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda(this$0, $channelId, $messageId, resultContinuation) {
    this.y6j_1 = this$0;
    this.z6j_1 = $channelId;
    this.a6k_1 = $messageId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.y6j_1.g5t((new HttpRequest()).o53(this.y6j_1.e5t_1 + '/channels/' + this.z6j_1 + '/messages/' + this.a6k_1 + '/reactions')).p53(MediaType$getInstance().y5t_1).w53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda).z2n = function ($this$withContext, completion) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda(this.y6j_1, this.z6j_1, this.a6k_1, completion);
    i.b6k_1 = $this$withContext;
    return i;
  };
  function ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda_0(this$0, $channelId, $messageId, resultContinuation) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda(this$0, $channelId, $messageId, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda(this$0, $channelId, $messageId, resultContinuation) {
    this.k6k_1 = this$0;
    this.l6k_1 = $channelId;
    this.m6k_1 = $messageId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda).n6b = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.n6b(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.k6k_1.u59(this.l6k_1, this.m6k_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda(this.k6k_1, this.l6k_1, this.m6k_1, completion);
    i.n6k_1 = $this$toBlocking;
    return i;
  };
  function ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda_0(this$0, $channelId, $messageId, resultContinuation) {
    var i = new ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda(this$0, $channelId, $messageId, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.n6b($this$toBlocking, $completion);
    }, 1);
  }
  function ReactionsResourceImpl$$createReactionCOROUTINE$(_this__u8e3s4, channelId, messageId, emoji, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w6k_1 = _this__u8e3s4;
    this.x6k_1 = channelId;
    this.y6k_1 = messageId;
    this.z6k_1 = emoji;
  }
  protoOf(ReactionsResourceImpl$$createReactionCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.d6l_1 = this.w6k_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.c6l_1 = this.d6l_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, ReactionsResourceImpl$ReactionsResourceImpl$createReaction$slambda_0(this.w6k_1, this.x6k_1, this.y6k_1, this.z6k_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.b6l_1 = suspendResult;
            var containsArg = this.b6l_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var this_0 = new ResponseUnit();
              this_0.limit = RateLimit$Companion$instance.of(this.b6l_1);
              this.a6l_1 = this_0;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.c6l_1.h5t(this.b6l_1);
          case 4:
            return this.a6l_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function ReactionsResourceImpl$$createReaction$suspendBridgeCOROUTINE$(_this__u8e3s4, channelId, messageId, emoji, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m6l_1 = _this__u8e3s4;
    this.n6l_1 = channelId;
    this.o6l_1 = messageId;
    this.p6l_1 = emoji;
  }
  protoOf(ReactionsResourceImpl$$createReaction$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.m6l_1.createReaction === protoOf(ReactionsResourceImpl).createReaction) {
              this.m8_1 = 2;
              suspendResult = this.m6l_1.k59(this.n6l_1, this.o6l_1, this.p6l_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.m6l_1.createReaction(this.n6l_1, this.o6l_1, this.p6l_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.q6l_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.q6l_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.q6l_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ReactionsResourceImpl$$deleteOwnReactionCOROUTINE$(_this__u8e3s4, channelId, messageId, emoji, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b6m_1 = _this__u8e3s4;
    this.c6m_1 = channelId;
    this.d6m_1 = messageId;
    this.e6m_1 = emoji;
  }
  protoOf(ReactionsResourceImpl$$deleteOwnReactionCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.i6m_1 = this.b6m_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.h6m_1 = this.i6m_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReaction$slambda_0(this.b6m_1, this.c6m_1, this.d6m_1, this.e6m_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.g6m_1 = suspendResult;
            var containsArg = this.g6m_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var this_0 = new ResponseUnit();
              this_0.limit = RateLimit$Companion$instance.of(this.g6m_1);
              this.f6m_1 = this_0;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.h6m_1.h5t(this.g6m_1);
          case 4:
            return this.f6m_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function ReactionsResourceImpl$$deleteOwnReaction$suspendBridgeCOROUTINE$(_this__u8e3s4, channelId, messageId, emoji, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r6m_1 = _this__u8e3s4;
    this.s6m_1 = channelId;
    this.t6m_1 = messageId;
    this.u6m_1 = emoji;
  }
  protoOf(ReactionsResourceImpl$$deleteOwnReaction$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.r6m_1.deleteOwnReaction === protoOf(ReactionsResourceImpl).deleteOwnReaction) {
              this.m8_1 = 2;
              suspendResult = this.r6m_1.n59(this.s6m_1, this.t6m_1, this.u6m_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.r6m_1.deleteOwnReaction(this.s6m_1, this.t6m_1, this.u6m_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.v6m_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.v6m_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.v6m_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ReactionsResourceImpl$$getReactionsCOROUTINE$(_this__u8e3s4, channelId, messageId, emoji, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.e6n_1 = _this__u8e3s4;
    this.f6n_1 = channelId;
    this.g6n_1 = messageId;
    this.h6n_1 = emoji;
  }
  protoOf(ReactionsResourceImpl$$getReactionsCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.l6n_1 = this.e6n_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.k6n_1 = this.l6n_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, ReactionsResourceImpl$ReactionsResourceImpl$getReactions$slambda_0(this.e6n_1, this.f6n_1, this.g6n_1, this.h6n_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.j6n_1 = suspendResult;
            var containsArg = this.j6n_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.j6n_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(PrimitiveClasses$getInstance().sb(), arrayOf([createInvariantKTypeProjection(createKType(getKClass(User), arrayOf([]), false))]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.j6n_1);
              this_3.json = this.j6n_1.o54();
              this.i6n_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.k6n_1.h5t(this.j6n_1);
          case 4:
            return this.i6n_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function ReactionsResourceImpl$$getReactions$suspendBridgeCOROUTINE$(_this__u8e3s4, channelId, messageId, emoji, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.u6n_1 = _this__u8e3s4;
    this.v6n_1 = channelId;
    this.w6n_1 = messageId;
    this.x6n_1 = emoji;
  }
  protoOf(ReactionsResourceImpl$$getReactions$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.u6n_1.getReactions === protoOf(ReactionsResourceImpl).getReactions) {
              this.m8_1 = 2;
              suspendResult = this.u6n_1.q59(this.v6n_1, this.w6n_1, this.x6n_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.u6n_1.getReactions(this.v6n_1, this.w6n_1, this.x6n_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.y6n_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.y6n_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.y6n_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ReactionsResourceImpl$$deleteAllReactionsCOROUTINE$(_this__u8e3s4, channelId, messageId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.h6o_1 = _this__u8e3s4;
    this.i6o_1 = channelId;
    this.j6o_1 = messageId;
  }
  protoOf(ReactionsResourceImpl$$deleteAllReactionsCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.n6o_1 = this.h6o_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.m6o_1 = this.n6o_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactions$slambda_0(this.h6o_1, this.i6o_1, this.j6o_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.l6o_1 = suspendResult;
            var containsArg = this.l6o_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var this_0 = new ResponseUnit();
              this_0.limit = RateLimit$Companion$instance.of(this.l6o_1);
              this.k6o_1 = this_0;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.m6o_1.h5t(this.l6o_1);
          case 4:
            return this.k6o_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function ReactionsResourceImpl$$deleteAllReactions$suspendBridgeCOROUTINE$(_this__u8e3s4, channelId, messageId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.w6o_1 = _this__u8e3s4;
    this.x6o_1 = channelId;
    this.y6o_1 = messageId;
  }
  protoOf(ReactionsResourceImpl$$deleteAllReactions$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.w6o_1.deleteAllReactions === protoOf(ReactionsResourceImpl).deleteAllReactions) {
              this.m8_1 = 2;
              suspendResult = this.w6o_1.t59(this.x6o_1, this.y6o_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.w6o_1.deleteAllReactions(this.x6o_1, this.y6o_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.z6o_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.z6o_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.z6o_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function ReactionsResourceImpl(uri, token) {
    ReactionsResourceImpl$static_init();
    AbstractResourceImpl.call(this, uri, token);
  }
  protoOf(ReactionsResourceImpl).k59 = function (channelId, messageId, emoji, $completion) {
    return (new ReactionsResourceImpl$$createReactionCOROUTINE$(this, channelId, messageId, emoji, $completion)).u8();
  };
  protoOf(ReactionsResourceImpl).createReaction = function (channelId, messageId, emoji) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.k59(channelId, messageId, emoji, $completion);
    });
  };
  protoOf(ReactionsResourceImpl).l59 = function (channelId, messageId, emoji, $completion) {
    return (new ReactionsResourceImpl$$createReaction$suspendBridgeCOROUTINE$(this, channelId, messageId, emoji, $completion)).u8();
  };
  protoOf(ReactionsResourceImpl).m59 = function (channelId, messageId, emoji) {
    return toBlocking(ReactionsResourceImpl$ReactionsResourceImpl$createReactionBlocking$slambda_0(this, channelId, messageId, emoji, null));
  };
  protoOf(ReactionsResourceImpl).n59 = function (channelId, messageId, emoji, $completion) {
    return (new ReactionsResourceImpl$$deleteOwnReactionCOROUTINE$(this, channelId, messageId, emoji, $completion)).u8();
  };
  protoOf(ReactionsResourceImpl).deleteOwnReaction = function (channelId, messageId, emoji) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.n59(channelId, messageId, emoji, $completion);
    });
  };
  protoOf(ReactionsResourceImpl).o59 = function (channelId, messageId, emoji, $completion) {
    return (new ReactionsResourceImpl$$deleteOwnReaction$suspendBridgeCOROUTINE$(this, channelId, messageId, emoji, $completion)).u8();
  };
  protoOf(ReactionsResourceImpl).p59 = function (channelId, messageId, emoji) {
    return toBlocking(ReactionsResourceImpl$ReactionsResourceImpl$deleteOwnReactionBlocking$slambda_0(this, channelId, messageId, emoji, null));
  };
  protoOf(ReactionsResourceImpl).q59 = function (channelId, messageId, emoji, $completion) {
    return (new ReactionsResourceImpl$$getReactionsCOROUTINE$(this, channelId, messageId, emoji, $completion)).u8();
  };
  protoOf(ReactionsResourceImpl).getReactions = function (channelId, messageId, emoji) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.q59(channelId, messageId, emoji, $completion);
    });
  };
  protoOf(ReactionsResourceImpl).r59 = function (channelId, messageId, emoji, $completion) {
    return (new ReactionsResourceImpl$$getReactions$suspendBridgeCOROUTINE$(this, channelId, messageId, emoji, $completion)).u8();
  };
  protoOf(ReactionsResourceImpl).s59 = function (channelId, messageId, emoji) {
    return toBlocking(ReactionsResourceImpl$ReactionsResourceImpl$getReactionsBlocking$slambda_0(this, channelId, messageId, emoji, null));
  };
  protoOf(ReactionsResourceImpl).t59 = function (channelId, messageId, $completion) {
    return (new ReactionsResourceImpl$$deleteAllReactionsCOROUTINE$(this, channelId, messageId, $completion)).u8();
  };
  protoOf(ReactionsResourceImpl).deleteAllReactions = function (channelId, messageId) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.t59(channelId, messageId, $completion);
    });
  };
  protoOf(ReactionsResourceImpl).u59 = function (channelId, messageId, $completion) {
    return (new ReactionsResourceImpl$$deleteAllReactions$suspendBridgeCOROUTINE$(this, channelId, messageId, $completion)).u8();
  };
  protoOf(ReactionsResourceImpl).v59 = function (channelId, messageId) {
    return toBlocking(ReactionsResourceImpl$ReactionsResourceImpl$deleteAllReactionsBlocking$slambda_0(this, channelId, messageId, null));
  };
  var UsersResourceImpl$static_init_state;
  function UsersResourceImpl$static_init() {
    var state = UsersResourceImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(UsersResourceImpl);
    }
    UsersResourceImpl$static_init_state = 0;
  }
  function UsersResourceImpl$UsersResourceImpl$getMe$slambda(this$0, resultContinuation) {
    this.i6p_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(UsersResourceImpl$UsersResourceImpl$getMe$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getMe$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getMe$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.i6p_1.g5t((new HttpRequest()).o53(this.i6p_1.e5t_1 + '/users/@me')).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getMe$slambda).z2n = function ($this$withContext, completion) {
    var i = new UsersResourceImpl$UsersResourceImpl$getMe$slambda(this.i6p_1, completion);
    i.j6p_1 = $this$withContext;
    return i;
  };
  function UsersResourceImpl$UsersResourceImpl$getMe$slambda_0(this$0, resultContinuation) {
    var i = new UsersResourceImpl$UsersResourceImpl$getMe$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda(this$0, resultContinuation) {
    this.s6p_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda).u6p = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.u6p(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.s6p_1.x59(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda(this.s6p_1, completion);
    i.t6p_1 = $this$toBlocking;
    return i;
  };
  function UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda_0(this$0, resultContinuation) {
    var i = new UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.u6p($this$toBlocking, $completion);
    }, 1);
  }
  function UsersResourceImpl$UsersResourceImpl$getUser$slambda(this$0, $userId, resultContinuation) {
    this.d6q_1 = this$0;
    this.e6q_1 = $userId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(UsersResourceImpl$UsersResourceImpl$getUser$slambda).x5t = function ($this$withContext, $completion) {
    return this.z2n($this$withContext, $completion).u8();
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getUser$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x5t(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getUser$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.d6q_1.g5t((new HttpRequest()).o53(this.d6q_1.e5t_1 + '/users/' + this.e6q_1)).p53(MediaType$getInstance().y5t_1).t53(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getUser$slambda).z2n = function ($this$withContext, completion) {
    var i = new UsersResourceImpl$UsersResourceImpl$getUser$slambda(this.d6q_1, this.e6q_1, completion);
    i.f6q_1 = $this$withContext;
    return i;
  };
  function UsersResourceImpl$UsersResourceImpl$getUser$slambda_0(this$0, $userId, resultContinuation) {
    var i = new UsersResourceImpl$UsersResourceImpl$getUser$slambda(this$0, $userId, resultContinuation);
    return constructCallableReference(function ($this$withContext, $completion) {
      return i.x5t($this$withContext, $completion);
    }, 1);
  }
  function UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda(this$0, $userId, resultContinuation) {
    this.o6q_1 = this$0;
    this.p6q_1 = $userId;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda).u6p = function ($this$toBlocking, $completion) {
    return this.z2n($this$toBlocking, $completion).u8();
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda).i9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.u6p(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 2;
            this.m8_1 = 1;
            suspendResult = this.o6q_1.a5a(this.p6q_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 2) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  protoOf(UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda).z2n = function ($this$toBlocking, completion) {
    var i = new UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda(this.o6q_1, this.p6q_1, completion);
    i.q6q_1 = $this$toBlocking;
    return i;
  };
  function UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda_0(this$0, $userId, resultContinuation) {
    var i = new UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda(this$0, $userId, resultContinuation);
    return constructCallableReference(function ($this$toBlocking, $completion) {
      return i.u6p($this$toBlocking, $completion);
    }, 1);
  }
  function UsersResourceImpl$$getMeCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.z6q_1 = _this__u8e3s4;
  }
  protoOf(UsersResourceImpl$$getMeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.d6r_1 = this.z6q_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.c6r_1 = this.d6r_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, UsersResourceImpl$UsersResourceImpl$getMe$slambda_0(this.z6q_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.b6r_1 = suspendResult;
            var containsArg = this.b6r_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.b6r_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(User), arrayOf([]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.b6r_1);
              this_3.json = this.b6r_1.o54();
              this.a6r_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.c6r_1.h5t(this.b6r_1);
          case 4:
            return this.a6r_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function UsersResourceImpl$$getMe$suspendBridgeCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m6r_1 = _this__u8e3s4;
  }
  protoOf(UsersResourceImpl$$getMe$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.m6r_1.getMe === protoOf(UsersResourceImpl).getMe) {
              this.m8_1 = 2;
              suspendResult = this.m6r_1.w59(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.m6r_1.getMe(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.n6r_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.n6r_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.n6r_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function UsersResourceImpl$$getUserCOROUTINE$(_this__u8e3s4, userId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y6r_1 = _this__u8e3s4;
    this.z6r_1 = userId;
  }
  protoOf(UsersResourceImpl$$getUserCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 6;
            this.d6s_1 = this.y6r_1;
            this.m8_1 = 1;
            continue $sm;
          case 1:
            this.c6s_1 = this.d6s_1;
            this.n8_1 = 5;
            this.m8_1 = 2;
            var tmp_0 = Dispatchers$getInstance().q22_1;
            suspendResult = withContext(tmp_0, UsersResourceImpl$UsersResourceImpl$getUser$slambda_0(this.y6r_1, this.z6r_1, null), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.b6s_1 = suspendResult;
            var containsArg = this.b6s_1.k54_1;
            if (200 <= containsArg ? containsArg <= 299 : false) {
              var tmp0 = InternalUtility$getInstance();
              var obj = this.b6s_1.o54();
              var this_0 = tmp0.c5t_1;
              var this_1 = this_0.ur();
              var this_2 = serializer(this_1, createKType(getKClass(User), arrayOf([]), false));
              var this_3 = new Response(this_0.d19(isInterface(this_2, KSerializer) ? this_2 : THROW_CCE(), obj));
              this_3.limit = RateLimit$Companion$instance.of(this.b6s_1);
              this_3.json = this.b6s_1.o54();
              this.a6s_1 = this_3;
              this.n8_1 = 6;
              this.m8_1 = 4;
              continue $sm;
            } else {
              this.m8_1 = 3;
              continue $sm;
            }

          case 3:
            throw this.c6s_1.h5t(this.b6s_1);
          case 4:
            return this.a6s_1;
          case 5:
            this.n8_1 = 6;
            if (this.p8_1 instanceof Exception) {
              var e = this.p8_1;
              var tmp0_elvis_lhs = e instanceof DiscordException ? e : null;
              throw tmp0_elvis_lhs == null ? DiscordException$DiscordException_init_$Create$(e) : tmp0_elvis_lhs;
            } else {
              throw this.p8_1;
            }

          case 6:
            throw this.p8_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.n8_1 === 6) {
          throw e_0;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e_0;
        }
      }
     while (true);
  };
  function UsersResourceImpl$$getUser$suspendBridgeCOROUTINE$(_this__u8e3s4, userId, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.m6s_1 = _this__u8e3s4;
    this.n6s_1 = userId;
  }
  protoOf(UsersResourceImpl$$getUser$suspendBridgeCOROUTINE$).u8 = function () {
    var suspendResult = this.o8_1;
    $sm: do
      try {
        var tmp = this.m8_1;
        switch (tmp) {
          case 0:
            this.n8_1 = 4;
            if (this.m6s_1.getUser === protoOf(UsersResourceImpl).getUser) {
              this.m8_1 = 2;
              suspendResult = this.m6s_1.z59(this.n6s_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.m8_1 = 1;
              suspendResult = await_0(this.m6s_1.getUser(this.n6s_1), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.o6s_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 2:
            this.o6s_1 = suspendResult;
            this.m8_1 = 3;
            continue $sm;
          case 3:
            return this.o6s_1;
          case 4:
            throw this.p8_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.n8_1 === 4) {
          throw e;
        } else {
          this.m8_1 = this.n8_1;
          this.p8_1 = e;
        }
      }
     while (true);
  };
  function UsersResourceImpl(uri, token) {
    UsersResourceImpl$static_init();
    AbstractResourceImpl.call(this, uri, token);
  }
  protoOf(UsersResourceImpl).w59 = function ($completion) {
    return (new UsersResourceImpl$$getMeCOROUTINE$(this, $completion)).u8();
  };
  protoOf(UsersResourceImpl).getMe = function () {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.w59($completion);
    });
  };
  protoOf(UsersResourceImpl).x59 = function ($completion) {
    return (new UsersResourceImpl$$getMe$suspendBridgeCOROUTINE$(this, $completion)).u8();
  };
  protoOf(UsersResourceImpl).y59 = function () {
    return toBlocking(UsersResourceImpl$UsersResourceImpl$getMeBlocking$slambda_0(this, null));
  };
  protoOf(UsersResourceImpl).z59 = function (userId, $completion) {
    return (new UsersResourceImpl$$getUserCOROUTINE$(this, userId, $completion)).u8();
  };
  protoOf(UsersResourceImpl).getUser = function (userId) {
    var tmp = this;
    return promisify(function ($completion) {
      return tmp.z59(userId, $completion);
    });
  };
  protoOf(UsersResourceImpl).a5a = function (userId, $completion) {
    return (new UsersResourceImpl$$getUser$suspendBridgeCOROUTINE$(this, userId, $completion)).u8();
  };
  protoOf(UsersResourceImpl).b5a = function (userId) {
    return toBlocking(UsersResourceImpl$UsersResourceImpl$getUserBlocking$slambda_0(this, userId, null));
  };
  var MediaType$instance;
  function MediaType$getInstance() {
    if (MediaType$instance == null)
      new MediaType();
    return MediaType$instance;
  }
  function MediaType() {
    MediaType$instance = this;
    this.y5t_1 = ContentType$Application$getInstance().l2y_1.toString();
  }
  function toBlocking(block) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('Blocking operations are not supported in JavaScript. Please use suspend functions or Promise-based APIs instead.');
  }
  //region block: post-declaration
  protoOf(GatewayResponse$$serializer).ez = typeParametersSerializers;
  protoOf(Attachment$$serializer).ez = typeParametersSerializers;
  protoOf(Channel$$serializer).ez = typeParametersSerializers;
  protoOf(Embed$$serializer).ez = typeParametersSerializers;
  protoOf(EmbedFooter$$serializer).ez = typeParametersSerializers;
  protoOf(EmbedMedia$$serializer).ez = typeParametersSerializers;
  protoOf(EmbedProvider$$serializer).ez = typeParametersSerializers;
  protoOf(EmbedAuthor$$serializer).ez = typeParametersSerializers;
  protoOf(EmbedField$$serializer).ez = typeParametersSerializers;
  protoOf(Emoji$$serializer).ez = typeParametersSerializers;
  protoOf(Guild$$serializer).ez = typeParametersSerializers;
  protoOf(GuildMember$$serializer).ez = typeParametersSerializers;
  protoOf(Message$$serializer).ez = typeParametersSerializers;
  protoOf(MessageReference$$serializer).ez = typeParametersSerializers;
  protoOf(ActionRowComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(ActionRowComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(ActionRowComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(ButtonComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(ButtonComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(ButtonComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(StringSelectComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(StringSelectComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(StringSelectComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(TextInputComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(TextInputComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(TextInputComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(UserSelectComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(UserSelectComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(UserSelectComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(RoleSelectComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(RoleSelectComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(RoleSelectComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(MentionableSelectComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(MentionableSelectComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(MentionableSelectComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(ChannelSelectComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(ChannelSelectComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(ChannelSelectComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(SectionComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(SectionComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(SectionComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(TextDisplayComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(TextDisplayComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(TextDisplayComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(ThumbnailComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(ThumbnailComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(ThumbnailComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(MediaGalleryComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(MediaGalleryComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(MediaGalleryComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(FileComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(FileComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(FileComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(SeparatorComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(SeparatorComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(SeparatorComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(ContainerComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(ContainerComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(ContainerComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(LabelComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(LabelComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(LabelComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(FileUploadComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(FileUploadComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(FileUploadComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(RadioGroupComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(RadioGroupComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(RadioGroupComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(CheckboxGroupComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(CheckboxGroupComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(CheckboxGroupComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(CheckboxComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(CheckboxComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(CheckboxComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(UnknownMessageComponent$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(UnknownMessageComponent), 'type', function () {
    return this.c5c();
  }, function (value) {
    this.b5c(value);
  });
  defineProp(protoOf(UnknownMessageComponent), 'id', function () {
    return this.f5b();
  }, function (value) {
    this.b5j(value);
  });
  protoOf(SelectOption$$serializer).ez = typeParametersSerializers;
  protoOf(SelectDefaultValue$$serializer).ez = typeParametersSerializers;
  protoOf(ComponentChoice$$serializer).ez = typeParametersSerializers;
  protoOf(MediaGalleryItem$$serializer).ez = typeParametersSerializers;
  protoOf(UnfurledMediaItem$$serializer).ez = typeParametersSerializers;
  protoOf(Reaction$$serializer).ez = typeParametersSerializers;
  protoOf(ReactionCountDetails$$serializer).ez = typeParametersSerializers;
  protoOf(Role$$serializer).ez = typeParametersSerializers;
  protoOf(User$$serializer).ez = typeParametersSerializers;
  protoOf(UserPrimaryGuild$$serializer).ez = typeParametersSerializers;
  defineProp(protoOf(DiscordImpl), 'apiHost', function () {
    return this.l57();
  });
  defineProp(protoOf(DiscordImpl), 'token', function () {
    return this.m57();
  });
  protoOf(ChannelsResourceImpl$CreateDmBody$$serializer).ez = typeParametersSerializers;
  protoOf(MessagesResourceImpl$CreateMessageBody$$serializer).ez = typeParametersSerializers;
  protoOf(MessagesResourceImpl$MessageReferenceBody$$serializer).ez = typeParametersSerializers;
  protoOf(MessagesResourceImpl$AttachmentBody$$serializer).ez = typeParametersSerializers;
  protoOf(MessagesResourceImpl$EditMessageBody$$serializer).ez = typeParametersSerializers;
  //endregion
  //region block: init
  Discord$Companion$instance = new Discord$Companion();
  Discord$static_init_state = 1;
  DiscordFactory$instance = new DiscordFactory();
  GatewayResponse$Companion$instance = new GatewayResponse$Companion();
  Attachment$Companion$instance = new Attachment$Companion();
  Channel$static_init_state = 1;
  Embed$static_init_state = 1;
  EmbedFooter$Companion$instance = new EmbedFooter$Companion();
  EmbedMedia$Companion$instance = new EmbedMedia$Companion();
  EmbedProvider$Companion$instance = new EmbedProvider$Companion();
  EmbedAuthor$Companion$instance = new EmbedAuthor$Companion();
  EmbedField$Companion$instance = new EmbedField$Companion();
  Emoji$Companion$instance = new Emoji$Companion();
  Guild$static_init_state = 1;
  GuildMember$static_init_state = 1;
  Message$static_init_state = 1;
  MessageReference$Companion$instance = new MessageReference$Companion();
  MessageComponent$Companion$instance = new MessageComponent$Companion();
  MessageComponent$static_init_state = 1;
  ActionRowComponent$static_init_state = 1;
  ButtonComponent$Companion$instance = new ButtonComponent$Companion();
  StringSelectComponent$static_init_state = 1;
  TextInputComponent$Companion$instance = new TextInputComponent$Companion();
  UserSelectComponent$static_init_state = 1;
  RoleSelectComponent$static_init_state = 1;
  MentionableSelectComponent$static_init_state = 1;
  ChannelSelectComponent$static_init_state = 1;
  SectionComponent$static_init_state = 1;
  TextDisplayComponent$Companion$instance = new TextDisplayComponent$Companion();
  ThumbnailComponent$Companion$instance = new ThumbnailComponent$Companion();
  MediaGalleryComponent$static_init_state = 1;
  FileComponent$Companion$instance = new FileComponent$Companion();
  SeparatorComponent$Companion$instance = new SeparatorComponent$Companion();
  ContainerComponent$static_init_state = 1;
  LabelComponent$Companion$instance = new LabelComponent$Companion();
  FileUploadComponent$static_init_state = 1;
  RadioGroupComponent$static_init_state = 1;
  CheckboxGroupComponent$static_init_state = 1;
  CheckboxComponent$Companion$instance = new CheckboxComponent$Companion();
  UnknownMessageComponent$Companion$instance = new UnknownMessageComponent$Companion();
  SelectOption$Companion$instance = new SelectOption$Companion();
  SelectDefaultValue$Companion$instance = new SelectDefaultValue$Companion();
  ComponentChoice$Companion$instance = new ComponentChoice$Companion();
  MediaGalleryItem$Companion$instance = new MediaGalleryItem$Companion();
  UnfurledMediaItem$Companion$instance = new UnfurledMediaItem$Companion();
  Reaction$static_init_state = 1;
  ReactionCountDetails$Companion$instance = new ReactionCountDetails$Companion();
  Role$Companion$instance = new Role$Companion();
  User$Companion$instance = new User$Companion();
  UserPrimaryGuild$Companion$instance = new UserPrimaryGuild$Companion();
  RateLimit$Companion$instance = new RateLimit$Companion();
  RateLimit$static_init_state = 1;
  AbstractResourceImpl$Companion$instance = new AbstractResourceImpl$Companion();
  AbstractResourceImpl$static_init_state = 1;
  ChannelsResourceImpl$CreateDmBody$Companion$instance = new ChannelsResourceImpl$CreateDmBody$Companion();
  ChannelsResourceImpl$static_init_state = 1;
  GatewayResourceImpl$static_init_state = 1;
  GuildsResourceImpl$static_init_state = 1;
  MessagesResourceImpl$CreateMessageBody$static_init_state = 1;
  MessagesResourceImpl$MessageReferenceBody$Companion$instance = new MessagesResourceImpl$MessageReferenceBody$Companion();
  MessagesResourceImpl$AttachmentBody$Companion$instance = new MessagesResourceImpl$AttachmentBody$Companion();
  MessagesResourceImpl$EditMessageBody$Companion$instance = new MessagesResourceImpl$EditMessageBody$Companion();
  MessagesResourceImpl$static_init_state = 1;
  ReactionsResourceImpl$static_init_state = 1;
  UsersResourceImpl$static_init_state = 1;
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var work = _.work || (_.work = {});
    var socialhub = work.socialhub || (work.socialhub = {});
    var kdiscord = socialhub.kdiscord || (socialhub.kdiscord = {});
    var Discord = {};
    kdiscord.Discord = Discord;
    defineProp(kdiscord.Discord, 'Companion', Discord$Companion$getInstance, VOID, true);
    var work_0 = _.work || (_.work = {});
    var socialhub_0 = work_0.socialhub || (work_0.socialhub = {});
    var kdiscord_0 = socialhub_0.kdiscord || (socialhub_0.kdiscord = {});
    defineProp(kdiscord_0, 'DiscordFactory', DiscordFactory$getInstance, VOID, true);
    var work_1 = _.work || (_.work = {});
    var socialhub_1 = work_1.socialhub || (work_1.socialhub = {});
    var kdiscord_1 = socialhub_1.kdiscord || (socialhub_1.kdiscord = {});
    var api = kdiscord_1.api || (kdiscord_1.api = {});
    var work_2 = _.work || (_.work = {});
    var socialhub_2 = work_2.socialhub || (work_2.socialhub = {});
    var kdiscord_2 = socialhub_2.kdiscord || (socialhub_2.kdiscord = {});
    var api_0 = kdiscord_2.api || (kdiscord_2.api = {});
    var work_3 = _.work || (_.work = {});
    var socialhub_3 = work_3.socialhub || (work_3.socialhub = {});
    var kdiscord_3 = socialhub_3.kdiscord || (socialhub_3.kdiscord = {});
    var api_1 = kdiscord_3.api || (kdiscord_3.api = {});
    var work_4 = _.work || (_.work = {});
    var socialhub_4 = work_4.socialhub || (work_4.socialhub = {});
    var kdiscord_4 = socialhub_4.kdiscord || (socialhub_4.kdiscord = {});
    var api_2 = kdiscord_4.api || (kdiscord_4.api = {});
    var work_5 = _.work || (_.work = {});
    var socialhub_5 = work_5.socialhub || (work_5.socialhub = {});
    var kdiscord_5 = socialhub_5.kdiscord || (socialhub_5.kdiscord = {});
    var api_3 = kdiscord_5.api || (kdiscord_5.api = {});
    var work_6 = _.work || (_.work = {});
    var socialhub_6 = work_6.socialhub || (work_6.socialhub = {});
    var kdiscord_6 = socialhub_6.kdiscord || (socialhub_6.kdiscord = {});
    var api_4 = kdiscord_6.api || (kdiscord_6.api = {});
    var work_7 = _.work || (_.work = {});
    var socialhub_7 = work_7.socialhub || (work_7.socialhub = {});
    var kdiscord_7 = socialhub_7.kdiscord || (socialhub_7.kdiscord = {});
    var api_5 = kdiscord_7.api || (kdiscord_7.api = {});
    var request = api_5.request || (api_5.request = {});
    var channels = request.channels || (request.channels = {});
    channels.ChannelsCreateDmRequest = ChannelsCreateDmRequest;
    var work_8 = _.work || (_.work = {});
    var socialhub_8 = work_8.socialhub || (work_8.socialhub = {});
    var kdiscord_8 = socialhub_8.kdiscord || (socialhub_8.kdiscord = {});
    var api_6 = kdiscord_8.api || (kdiscord_8.api = {});
    var request_0 = api_6.request || (api_6.request = {});
    var guilds = request_0.guilds || (request_0.guilds = {});
    guilds.GuildsListRequest = GuildsListRequest;
    var work_9 = _.work || (_.work = {});
    var socialhub_9 = work_9.socialhub || (work_9.socialhub = {});
    var kdiscord_9 = socialhub_9.kdiscord || (socialhub_9.kdiscord = {});
    var api_7 = kdiscord_9.api || (kdiscord_9.api = {});
    var request_1 = api_7.request || (api_7.request = {});
    var messages = request_1.messages || (request_1.messages = {});
    messages.MessagesCreateRequest = MessagesCreateRequest;
    var work_10 = _.work || (_.work = {});
    var socialhub_10 = work_10.socialhub || (work_10.socialhub = {});
    var kdiscord_10 = socialhub_10.kdiscord || (socialhub_10.kdiscord = {});
    var api_8 = kdiscord_10.api || (kdiscord_10.api = {});
    var request_2 = api_8.request || (api_8.request = {});
    var messages_0 = request_2.messages || (request_2.messages = {});
    messages_0.MessagesEditRequest = MessagesEditRequest;
    var work_11 = _.work || (_.work = {});
    var socialhub_11 = work_11.socialhub || (work_11.socialhub = {});
    var kdiscord_11 = socialhub_11.kdiscord || (socialhub_11.kdiscord = {});
    var api_9 = kdiscord_11.api || (kdiscord_11.api = {});
    var request_3 = api_9.request || (api_9.request = {});
    var messages_1 = request_3.messages || (request_3.messages = {});
    messages_1.MessagesListRequest = MessagesListRequest;
    var work_12 = _.work || (_.work = {});
    var socialhub_12 = work_12.socialhub || (work_12.socialhub = {});
    var kdiscord_12 = socialhub_12.kdiscord || (socialhub_12.kdiscord = {});
    var api_10 = kdiscord_12.api || (kdiscord_12.api = {});
    var response = api_10.response || (api_10.response = {});
    var gateway = response.gateway || (response.gateway = {});
    gateway.GatewayResponse = GatewayResponse;
    var work_13 = _.work || (_.work = {});
    var socialhub_13 = work_13.socialhub || (work_13.socialhub = {});
    var kdiscord_13 = socialhub_13.kdiscord || (socialhub_13.kdiscord = {});
    var entity = kdiscord_13.entity || (kdiscord_13.entity = {});
    entity.Attachment = Attachment;
    var work_14 = _.work || (_.work = {});
    var socialhub_14 = work_14.socialhub || (work_14.socialhub = {});
    var kdiscord_14 = socialhub_14.kdiscord || (socialhub_14.kdiscord = {});
    var entity_0 = kdiscord_14.entity || (kdiscord_14.entity = {});
    entity_0.Channel = Channel;
    var work_15 = _.work || (_.work = {});
    var socialhub_15 = work_15.socialhub || (work_15.socialhub = {});
    var kdiscord_15 = socialhub_15.kdiscord || (socialhub_15.kdiscord = {});
    var entity_1 = kdiscord_15.entity || (kdiscord_15.entity = {});
    entity_1.Embed = Embed;
    entity_1.EmbedFooter = EmbedFooter;
    entity_1.EmbedMedia = EmbedMedia;
    entity_1.EmbedProvider = EmbedProvider;
    entity_1.EmbedAuthor = EmbedAuthor;
    entity_1.EmbedField = EmbedField;
    var work_16 = _.work || (_.work = {});
    var socialhub_16 = work_16.socialhub || (work_16.socialhub = {});
    var kdiscord_16 = socialhub_16.kdiscord || (socialhub_16.kdiscord = {});
    var entity_2 = kdiscord_16.entity || (kdiscord_16.entity = {});
    entity_2.Emoji = Emoji;
    var work_17 = _.work || (_.work = {});
    var socialhub_17 = work_17.socialhub || (work_17.socialhub = {});
    var kdiscord_17 = socialhub_17.kdiscord || (socialhub_17.kdiscord = {});
    var entity_3 = kdiscord_17.entity || (kdiscord_17.entity = {});
    entity_3.Guild = Guild;
    var work_18 = _.work || (_.work = {});
    var socialhub_18 = work_18.socialhub || (work_18.socialhub = {});
    var kdiscord_18 = socialhub_18.kdiscord || (socialhub_18.kdiscord = {});
    var entity_4 = kdiscord_18.entity || (kdiscord_18.entity = {});
    entity_4.GuildMember = GuildMember;
    var work_19 = _.work || (_.work = {});
    var socialhub_19 = work_19.socialhub || (work_19.socialhub = {});
    var kdiscord_19 = socialhub_19.kdiscord || (socialhub_19.kdiscord = {});
    var entity_5 = kdiscord_19.entity || (kdiscord_19.entity = {});
    entity_5.Message = Message;
    entity_5.MessageReference = MessageReference;
    var work_20 = _.work || (_.work = {});
    var socialhub_20 = work_20.socialhub || (work_20.socialhub = {});
    var kdiscord_20 = socialhub_20.kdiscord || (socialhub_20.kdiscord = {});
    var entity_6 = kdiscord_20.entity || (kdiscord_20.entity = {});
    entity_6.ActionRowComponent = ActionRowComponent;
    entity_6.ButtonComponent = ButtonComponent;
    entity_6.StringSelectComponent = StringSelectComponent;
    entity_6.TextInputComponent = TextInputComponent;
    entity_6.UserSelectComponent = UserSelectComponent;
    entity_6.RoleSelectComponent = RoleSelectComponent;
    entity_6.MentionableSelectComponent = MentionableSelectComponent;
    entity_6.ChannelSelectComponent = ChannelSelectComponent;
    entity_6.SectionComponent = SectionComponent;
    entity_6.TextDisplayComponent = TextDisplayComponent;
    entity_6.ThumbnailComponent = ThumbnailComponent;
    entity_6.MediaGalleryComponent = MediaGalleryComponent;
    entity_6.FileComponent = FileComponent;
    entity_6.SeparatorComponent = SeparatorComponent;
    entity_6.ContainerComponent = ContainerComponent;
    entity_6.LabelComponent = LabelComponent;
    entity_6.FileUploadComponent = FileUploadComponent;
    entity_6.RadioGroupComponent = RadioGroupComponent;
    entity_6.CheckboxGroupComponent = CheckboxGroupComponent;
    entity_6.CheckboxComponent = CheckboxComponent;
    entity_6.UnknownMessageComponent = UnknownMessageComponent;
    entity_6.SelectOption = SelectOption;
    entity_6.SelectDefaultValue = SelectDefaultValue;
    entity_6.ComponentChoice = ComponentChoice;
    entity_6.MediaGalleryItem = MediaGalleryItem;
    entity_6.UnfurledMediaItem = UnfurledMediaItem;
    var work_21 = _.work || (_.work = {});
    var socialhub_21 = work_21.socialhub || (work_21.socialhub = {});
    var kdiscord_21 = socialhub_21.kdiscord || (socialhub_21.kdiscord = {});
    var entity_7 = kdiscord_21.entity || (kdiscord_21.entity = {});
    entity_7.Reaction = Reaction;
    entity_7.ReactionCountDetails = ReactionCountDetails;
    var work_22 = _.work || (_.work = {});
    var socialhub_22 = work_22.socialhub || (work_22.socialhub = {});
    var kdiscord_22 = socialhub_22.kdiscord || (socialhub_22.kdiscord = {});
    var entity_8 = kdiscord_22.entity || (kdiscord_22.entity = {});
    entity_8.Role = Role;
    var work_23 = _.work || (_.work = {});
    var socialhub_23 = work_23.socialhub || (work_23.socialhub = {});
    var kdiscord_23 = socialhub_23.kdiscord || (socialhub_23.kdiscord = {});
    var entity_9 = kdiscord_23.entity || (kdiscord_23.entity = {});
    entity_9.User = User;
    entity_9.UserPrimaryGuild = UserPrimaryGuild;
    var work_24 = _.work || (_.work = {});
    var socialhub_24 = work_24.socialhub || (work_24.socialhub = {});
    var kdiscord_24 = socialhub_24.kdiscord || (socialhub_24.kdiscord = {});
    var entity_10 = kdiscord_24.entity || (kdiscord_24.entity = {});
    var share = entity_10.share || (entity_10.share = {});
    share.FileContent = FileContent;
    var work_25 = _.work || (_.work = {});
    var socialhub_25 = work_25.socialhub || (work_25.socialhub = {});
    var kdiscord_25 = socialhub_25.kdiscord || (socialhub_25.kdiscord = {});
    var entity_11 = kdiscord_25.entity || (kdiscord_25.entity = {});
    var share_0 = entity_11.share || (entity_11.share = {});
    share_0.RateLimit = RateLimit;
    defineProp(share_0.RateLimit, 'Companion', RateLimit$Companion$getInstance, VOID, true);
    var work_26 = _.work || (_.work = {});
    var socialhub_26 = work_26.socialhub || (work_26.socialhub = {});
    var kdiscord_26 = socialhub_26.kdiscord || (socialhub_26.kdiscord = {});
    var entity_12 = kdiscord_26.entity || (kdiscord_26.entity = {});
    var share_1 = entity_12.share || (entity_12.share = {});
    share_1.Response = Response;
    var work_27 = _.work || (_.work = {});
    var socialhub_27 = work_27.socialhub || (work_27.socialhub = {});
    var kdiscord_27 = socialhub_27.kdiscord || (socialhub_27.kdiscord = {});
    var entity_13 = kdiscord_27.entity || (kdiscord_27.entity = {});
    var share_2 = entity_13.share || (entity_13.share = {});
    share_2.ResponseUnit = ResponseUnit;
  }
  $jsExportAll$(_);
  _.$jsExportAll$ = $jsExportAll$;
  _.$_$ = _.$_$ || {};
  _.$_$.a = User$$serializer$getInstance;
  _.$_$.b = InternalUtility$getInstance;
  _.$_$.c = DiscordFactory$instance;
  _.$_$.d = GatewayResource$getGateway$virtualSuspendBridge;
  _.$_$.e = Guild;
  _.$_$.f = Message;
  //endregion
  return _;
}));

//# sourceMappingURL=kdiscord-core.js.map
